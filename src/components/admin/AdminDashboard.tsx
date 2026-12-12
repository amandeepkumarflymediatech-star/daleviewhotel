'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  DEFAULT_SITE_BRANDING,
  type SiteBrandingConfig,
} from '@/data/branding';
import { FAQ_PAGE_OPTIONS } from '@/data/faq-pages';
import {
  DEFAULT_SEO_FILES_CONFIG,
  type SeoFilesConfig,
} from '@/data/seo-files';
import type { BlogPost, BlogStatus } from '@/lib/blogs';
import type { CustomPageRecord, CustomPageStatus } from '@/lib/custom-pages';
import type { EnquiryRecord, EnquiryStatus } from '@/lib/enquiries';
import type { FaqItem } from '@/lib/faqs';
import type { PageContentOverride } from '@/lib/page-content';
import type { MergedPageSeo } from '@/lib/seo-db';
import { paginateList, PaginationBar } from './PaginationBar';

const BlogCkEditor = dynamic(
  () => import('./BlogCkEditor').then((m) => m.BlogCkEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[220px] rounded-xl border border-stone-300 bg-stone-50 flex items-center justify-center text-xs text-stone-500">
        Loading CKEditor...
      </div>
    ),
  }
);

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

type NavSection =
  | 'overview'
  | 'pages'
  | 'blogs'
  | 'faqs'
  | 'seo'
  | 'crawl'
  | 'scripts'
  | 'branding'
  | 'enquiries';

const SECTION_META: Record<
  NavSection,
  { label: string; subtitle: string; icon: string }
> = {
  overview: {
    label: 'Dashboard Overview',
    subtitle: 'Site-wide metrics, quick actions, and paginated summaries',
    icon: 'fa-gauge-high',
  },
  pages: {
    label: 'All Pages & Dynamic CMS',
    subtitle: 'Manage all 12 built-in routes, dynamic banners, and custom pages',
    icon: 'fa-layer-group',
  },
  blogs: {
    label: 'Blogs & Articles',
    subtitle: 'Publish travel guides with CKEditor and per-post SEO metadata',
    icon: 'fa-newspaper',
  },
  faqs: {
    label: 'FAQs Manager',
    subtitle: 'Create, edit, reorder and toggle dynamic FAQs across hotel pages',
    icon: 'fa-circle-question',
  },
  seo: {
    label: 'Dynamic Page SEO',
    subtitle: 'Edit meta tags, Open Graph, Twitter Cards & Schema JSON-LD',
    icon: 'fa-magnifying-glass-chart',
  },
  crawl: {
    label: 'Sitemap, Robots & LLMs.txt',
    subtitle: 'Configure dynamic sitemap.xml, robots.txt & AI llms.txt files',
    icon: 'fa-robot',
  },
  scripts: {
    label: 'Global Header & Footer',
    subtitle: 'Paste analytics, pixels, verification tags & chat widgets',
    icon: 'fa-code',
  },
  branding: {
    label: 'Site Branding & Contact',
    subtitle: 'Update phone, WhatsApp, email, address & social links globally',
    icon: 'fa-sliders',
  },
  enquiries: {
    label: 'Bookings & Enquiries',
    subtitle: 'Review guest reservations, contact messages & statuses',
    icon: 'fa-inbox',
  },
};

const BUILTIN_PAGE_LABELS: Record<string, string> = {
  '/': 'Home Page',
  '/about': 'About Us',
  '/rooms': 'Rooms & Suites',
  '/dining': 'Hill-View Dining',
  '/destination-wedding-manali': 'Destination Wedding',
  '/corporate-booking': 'Corporate Booking',
  '/college-booking': 'College Booking',
  '/special-day-booking': 'Special Day Booking',
  '/b2b-groups': 'B2B & Travel Agents',
  '/gallery': 'Gallery & Videos',
  '/contact': 'Contact & Map',
  '/blog': 'Blog Index',
};

const IMAGE_PRESETS = [
  '/assets/images/gallery_apple_orchard.jpg',
  '/assets/images/real/hotel_client_2.jpg',
  '/assets/images/real/hotel_client_6.jpg',
  '/assets/images/real/hotel_client_10.jpg',
  '/assets/images/real/hotel_client_11.jpg',
  '/assets/images/real/hotel_client_13.jpg',
  '/assets/images/real/hotel_client_14.jpg',
  '/assets/images/real/hotel_client_15.jpg',
  '/assets/images/banner_rooms.jpg',
  '/assets/images/banner_dining.jpg',
  '/assets/images/night_gala_luxury.jpg',
  '/assets/images/gallery_mountain_snow.jpg',
];

const EMPTY_BLOG_FORM = {
  id: null as number | null,
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '/assets/images/gallery_apple_orchard.jpg',
  author: 'Hotel Dale View Desk',
  category: 'Manali Travel Guide',
  tags: '',
  status: 'published' as BlogStatus,
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  ogTitle: '',
  ogDescription: '',
  ogImage: '',
  canonicalUrl: '',
};

const EMPTY_CUSTOM_PAGE_FORM = {
  id: null as number | null,
  title: '',
  slug: '',
  subtitle: '',
  heroBadge: 'Hotel Dale View Exclusive',
  heroImage: '/assets/images/real/hotel_client_2.jpg',
  content: '',
  status: 'published' as CustomPageStatus,
  showInNav: false,
  navLabel: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  ogImage: '',
  canonicalUrl: '',
  jsonLd: '',
};

const EMPTY_FAQ_FORM = {
  id: null as number | null,
  pageKey: '/',
  question: '',
  answer: '',
  sortOrder: 1,
  isActive: true,
};

export function AdminDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Navigation & Responsive Sidebar state
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Pagination states for EVERY section (zero scroll)
  const [sidebarQuickPage, setSidebarQuickPage] = useState(1);
  const [overviewPagesPage, setOverviewPagesPage] = useState(1);
  const [overviewEnquiriesPage, setOverviewEnquiriesPage] = useState(1);
  const [builtinRoutesPage, setBuiltinRoutesPage] = useState(1);
  const [customPagesListPage, setCustomPagesListPage] = useState(1);
  const [customPageEditorStep, setCustomPageEditorStep] = useState(1);
  const [blogsListPage, setBlogsListPage] = useState(1);
  const [blogSearch, setBlogSearch] = useState('');
  const [blogEditorStep, setBlogEditorStep] = useState(1);
  const [faqsListPage, setFaqsListPage] = useState(1);
  const [faqSearch, setFaqSearch] = useState('');
  const [faqPageFilter, setFaqPageFilter] = useState('all');
  const [seoRoutesPage, setSeoRoutesPage] = useState(1);
  const [seoSearch, setSeoSearch] = useState('');
  const [seoEditorStep, setSeoEditorStep] = useState(1);
  const [crawlSectionPage, setCrawlSectionPage] = useState(1);
  const [llmsPreviewPage, setLlmsPreviewPage] = useState(1);
  const [scriptsSectionPage, setScriptsSectionPage] = useState(1);
  const [brandingSectionPage, setBrandingSectionPage] = useState(1);
  const [enquiriesPage, setEnquiriesPage] = useState(1);
  const [enquiriesPageSize, setEnquiriesPageSize] = useState(5);

  // Data state
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG_FORM);
  const [blogSaving, setBlogSaving] = useState(false);
  const [previewBlog, setPreviewBlog] = useState<BlogPost | null>(null);

  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [faqForm, setFaqForm] = useState(EMPTY_FAQ_FORM);
  const [faqSaving, setFaqSaving] = useState(false);

  const [seoPages, setSeoPages] = useState<MergedPageSeo[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string>('/');
  const [isCreatingSeo, setIsCreatingSeo] = useState(false);
  const [previewSeo, setPreviewSeo] = useState<MergedPageSeo | null>(null);
  const [seoForm, setSeoForm] = useState({
    routeKey: '/',
    title: '',
    description: '',
    keywords: '',
    canonicalUrl: '',
    robots: 'index, follow',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    jsonLd: '',
  });
  const [seoSaving, setSeoSaving] = useState(false);

  // All Pages + Custom Pages + Page Content Overrides
  const [pagesSubTab, setPagesSubTab] = useState<'builtin' | 'custom'>('builtin');
  const [customPages, setCustomPages] = useState<CustomPageRecord[]>([]);
  const [customPageForm, setCustomPageForm] = useState(EMPTY_CUSTOM_PAGE_FORM);
  const [customPageSaving, setCustomPageSaving] = useState(false);

  const [pageOverrides, setPageOverrides] = useState<PageContentOverride[]>([]);
  const [overrideForm, setOverrideForm] = useState({
    routeKey: '/',
    announcementText: '',
    customSectionTitle: '',
    customSectionHtml: '',
    isActive: true,
  });
  const [overrideSaving, setOverrideSaving] = useState(false);

  // Global Scripts
  const [headerScripts, setHeaderScripts] = useState('');
  const [footerScripts, setFooterScripts] = useState('');
  const [scriptsUpdatedAt, setScriptsUpdatedAt] = useState<string | null>(null);
  const [scriptsSaving, setScriptsSaving] = useState(false);

  // Site Branding
  const [brandingForm, setBrandingForm] =
    useState<SiteBrandingConfig>(DEFAULT_SITE_BRANDING);
  const [brandingSaving, setBrandingSaving] = useState(false);

  // Crawl & AI Files
  const [seoFilesForm, setSeoFilesForm] = useState<SeoFilesConfig>(
    DEFAULT_SEO_FILES_CONFIG
  );
  const [robotsPreview, setRobotsPreview] = useState('');
  const [llmsPreview, setLlmsPreview] = useState('');
  const [seoFilesSaving, setSeoFilesSaving] = useState(false);

  // Enquiries
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');
  const [enquirySearch, setEnquirySearch] = useState<string>('');

  const notify = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const loadSeoSelection = useCallback((page: MergedPageSeo) => {
    setIsCreatingSeo(false);
    setSelectedRoute(page.routeKey);
    setSeoForm({
      routeKey: page.routeKey,
      title: page.title || '',
      description: page.description || '',
      keywords: page.keywords || '',
      canonicalUrl: page.canonicalUrl || '',
      robots: page.robots || 'index, follow',
      ogTitle: page.ogTitle || '',
      ogDescription: page.ogDescription || '',
      ogImage: page.ogImage || '',
      twitterTitle: page.twitterTitle || '',
      twitterDescription: page.twitterDescription || '',
      twitterImage: page.twitterImage || '',
      jsonLd: page.jsonLd?.length ? JSON.stringify(page.jsonLd, null, 2) : '',
    });
  }, []);

  const selectPageOverride = useCallback(
    (routeKey: string, list: PageContentOverride[]) => {
      const found = list.find((o) => o.routeKey === routeKey);
      setOverrideForm({
        routeKey,
        announcementText: found?.announcementText || '',
        customSectionTitle: found?.customSectionTitle || '',
        customSectionHtml: found?.customSectionHtml || '',
        isActive: found ? found.isActive : true,
      });
    },
    []
  );

  const selectedRouteRef = useRef(selectedRoute);
  selectedRouteRef.current = selectedRoute;
  const isCreatingSeoRef = useRef(isCreatingSeo);
  isCreatingSeoRef.current = isCreatingSeo;
  const overrideRouteRef = useRef(overrideForm.routeKey);
  overrideRouteRef.current = overrideForm.routeKey;

  const loadAllData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [
        blogsRes,
        faqsRes,
        seoRes,
        settingsRes,
        enqRes,
        pagesRes,
        contentRes,
        brandingRes,
        seoFilesRes,
      ] = await Promise.all([
        fetch('/api/admin/blogs'),
        fetch('/api/admin/faqs'),
        fetch('/api/admin/seo'),
        fetch('/api/admin/settings'),
        fetch('/api/enquiries?limit=150'),
        fetch('/api/admin/pages'),
        fetch('/api/admin/page-content'),
        fetch('/api/admin/site-config'),
        fetch('/api/admin/seo-files'),
      ]);

      if ([blogsRes, faqsRes, seoRes, settingsRes, enqRes, pagesRes, contentRes, brandingRes, seoFilesRes].some((r) => r.status === 401)) {
        setAuthenticated(false);
        setAuthError('Session expired or missing cookie. Please sign in again.');
        return;
      }

      if (blogsRes.ok) {
        const d = (await blogsRes.json()) as { blogs: BlogPost[] };
        setBlogs(d.blogs || []);
      } else {
        const e = (await blogsRes.json().catch(() => ({}))) as { message?: string };
        if (e.message) notify('err', `Blogs: ${e.message}`);
      }

      if (faqsRes.ok) {
        const d = (await faqsRes.json()) as { faqs: FaqItem[] };
        setFaqs(d.faqs || []);
      } else {
        const e = (await faqsRes.json().catch(() => ({}))) as { message?: string };
        if (e.message) notify('err', `FAQs: ${e.message}`);
      }

      if (seoRes.ok) {
        const d = (await seoRes.json()) as { pages: MergedPageSeo[] };
        setSeoPages(d.pages || []);
        const current =
          d.pages?.find((p) => p.routeKey === selectedRouteRef.current) || d.pages?.[0];
        if (current && !isCreatingSeoRef.current) loadSeoSelection(current);
      } else {
        const e = (await seoRes.json().catch(() => ({}))) as { message?: string };
        if (e.message) notify('err', `SEO: ${e.message}`);
      }

      if (settingsRes.ok) {
        const d = (await settingsRes.json()) as {
          settings: {
            headerScripts: string;
            footerScripts: string;
            updatedAt: string | null;
          };
        };
        setHeaderScripts(d.settings?.headerScripts || '');
        setFooterScripts(d.settings?.footerScripts || '');
        setScriptsUpdatedAt(d.settings?.updatedAt || null);
      }

      if (enqRes.ok) {
        const d = (await enqRes.json()) as { enquiries: EnquiryRecord[] };
        setEnquiries(d.enquiries || []);
      }

      if (pagesRes.ok) {
        const d = (await pagesRes.json()) as { pages: CustomPageRecord[] };
        setCustomPages(d.pages || []);
      }

      if (contentRes.ok) {
        const d = (await contentRes.json()) as {
          overrides: PageContentOverride[];
        };
        const ovs = d.overrides || [];
        setPageOverrides(ovs);
        selectPageOverride(overrideRouteRef.current, ovs);
      }

      if (brandingRes.ok) {
        const d = (await brandingRes.json()) as {
          branding: SiteBrandingConfig;
        };
        if (d.branding) setBrandingForm(d.branding);
      }

      if (seoFilesRes.ok) {
        const d = (await seoFilesRes.json()) as {
          config: SeoFilesConfig;
          robotsPreview: string;
          llmsPreview: string;
        };
        if (d.config) setSeoFilesForm(d.config);
        setRobotsPreview(d.robotsPreview || '');
        setLlmsPreview(d.llmsPreview || '');
      }
    } catch {
      notify('err', 'Failed to refresh some admin resources.');
    } finally {
      setRefreshing(false);
    }
  }, [loadSeoSelection, notify, selectPageOverride]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/auth');
        const data = (await res.json()) as {
          configured: boolean;
          authenticated: boolean;
        };
        setAuthConfigured(data.configured);
        setAuthenticated(data.authenticated);
        if (data.authenticated) {
          await loadAllData();
        }
      } finally {
        setAuthLoading(false);
      }
    })();
  }, [loadAllData]);

  const navigateTo = (section: NavSection) => {
    setActiveSection(section);
    setMobileSidebarOpen(false);
  };

  const openSeoForRoute = (routeKey: string) => {
    const match = seoPages.find((p) => p.routeKey === routeKey);
    if (match) loadSeoSelection(match);
    setSeoEditorStep(1);
    navigateTo('seo');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { message?: string };
    if (res.ok) {
      setAuthenticated(true);
      setPassword('');
      await loadAllData();
    } else {
      setAuthError(data.message || 'Invalid password.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  // Blog CRUD
  const handleEditBlog = (post: BlogPost) => {
    setBlogForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      author: post.author,
      category: post.category,
      tags: post.tags,
      status: post.status,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      seoKeywords: post.seoKeywords,
      ogTitle: post.ogTitle,
      ogDescription: post.ogDescription,
      ogImage: post.ogImage,
      canonicalUrl: post.canonicalUrl,
    });
    setBlogEditorStep(1);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title.trim() || !stripHtmlTags(blogForm.content)) {
      setBlogEditorStep(1);
      notify('err', 'Post title and article content are required on Step 1.');
      return;
    }
    setBlogSaving(true);
    try {
      const isEdit = blogForm.id !== null;
      const res = await fetch(
        isEdit ? `/api/admin/blogs/${blogForm.id}` : '/api/admin/blogs',
        {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(blogForm),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        blog?: BlogPost;
        message?: string;
      };
      if (res.ok && data.blog) {
        notify('ok', isEdit ? 'Blog post updated.' : 'Blog post created.');
        handleEditBlog(data.blog);
        const listRes = await fetch('/api/admin/blogs');
        if (listRes.ok) {
          const ld = (await listRes.json()) as { blogs: BlogPost[] };
          setBlogs(ld.blogs || []);
        }
      } else {
        notify('err', data.message || 'Failed to save blog.');
      }
    } catch {
      notify('err', 'Network error while saving blog post.');
    } finally {
      setBlogSaving(false);
    }
  };

  const handleDeleteBlog = async (id: number) => {
    if (!window.confirm('Delete this blog post permanently?')) return;
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        notify('ok', 'Blog post deleted.');
        setBlogs((prev) => prev.filter((b) => b.id !== id));
        if (blogForm.id === id) setBlogForm(EMPTY_BLOG_FORM);
        if (previewBlog?.id === id) setPreviewBlog(null);
      } else {
        notify('err', data.message || 'Failed to delete blog.');
      }
    } catch {
      notify('err', 'Network error while deleting blog post.');
    }
  };

  // FAQs CRUD
  const handleEditFaq = (item: FaqItem) => {
    setFaqForm({
      id: item.id,
      pageKey: item.pageKey,
      question: item.question,
      answer: item.answer,
      sortOrder: item.sortOrder,
      isActive: item.isActive,
    });
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqForm.question.trim() || !faqForm.answer.trim()) {
      notify('err', 'FAQ question and answer are required.');
      return;
    }
    setFaqSaving(true);
    try {
      const isEdit = faqForm.id !== null;
      const res = await fetch('/api/admin/faqs', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(faqForm),
      });
      const data = (await res.json().catch(() => ({}))) as {
        faq?: FaqItem;
        message?: string;
      };
      if (res.ok && data.faq) {
        notify('ok', isEdit ? 'FAQ updated.' : 'FAQ created.');
        const listRes = await fetch('/api/admin/faqs');
        if (listRes.ok) {
          const ld = (await listRes.json()) as { faqs: FaqItem[] };
          setFaqs(ld.faqs || []);
        }
        setFaqForm({
          ...EMPTY_FAQ_FORM,
          pageKey: data.faq.pageKey,
          sortOrder: (faqs.filter((f) => f.pageKey === data.faq!.pageKey).length || 0) + 1,
        });
      } else {
        notify('err', data.message || 'Failed to save FAQ.');
      }
    } catch {
      notify('err', 'Network error while saving FAQ.');
    } finally {
      setFaqSaving(false);
    }
  };

  const handleDeleteFaq = async (id: number) => {
    if (!window.confirm('Delete this FAQ item permanently?')) return;
    try {
      const res = await fetch(`/api/admin/faqs?id=${id}`, { method: 'DELETE' });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        notify('ok', 'FAQ deleted.');
        setFaqs((prev) => prev.filter((f) => f.id !== id));
        if (faqForm.id === id) setFaqForm(EMPTY_FAQ_FORM);
      } else {
        notify('err', data.message || 'Failed to delete FAQ.');
      }
    } catch {
      notify('err', 'Network error while deleting FAQ.');
    }
  };

  const handleToggleFaqActive = async (item: FaqItem) => {
    try {
      const res = await fetch('/api/admin/faqs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, isActive: !item.isActive }),
      });
      if (res.ok) {
        setFaqs((prev) =>
          prev.map((f) => (f.id === item.id ? { ...f, isActive: !item.isActive } : f))
        );
        notify('ok', !item.isActive ? 'FAQ enabled.' : 'FAQ hidden.');
      } else {
        notify('err', 'Failed to update FAQ status.');
      }
    } catch {
      notify('err', 'Network error while updating FAQ.');
    }
  };

  // Custom Pages CRUD
  const handleEditCustomPage = (cp: CustomPageRecord) => {
    setCustomPageForm({
      id: cp.id,
      title: cp.title,
      slug: cp.slug,
      subtitle: cp.subtitle,
      heroBadge: cp.heroBadge,
      heroImage: cp.heroImage,
      content: cp.content,
      status: cp.status,
      showInNav: cp.showInNav,
      navLabel: cp.navLabel,
      seoTitle: cp.seoTitle,
      seoDescription: cp.seoDescription,
      seoKeywords: cp.seoKeywords,
      ogImage: cp.ogImage,
      canonicalUrl: cp.canonicalUrl,
      jsonLd: cp.jsonLd,
    });
    setPagesSubTab('custom');
    setCustomPageEditorStep(1);
  };

  const handleSaveCustomPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPageForm.title.trim() || !customPageForm.content.trim()) {
      setCustomPageEditorStep(1);
      notify('err', 'Page title and content are required on Step 1.');
      return;
    }
    if (customPageForm.jsonLd.trim()) {
      try {
        JSON.parse(customPageForm.jsonLd);
      } catch {
        notify('err', 'Page JSON-LD contains invalid JSON syntax.');
        return;
      }
    }
    setCustomPageSaving(true);
    try {
      const isEdit = customPageForm.id !== null;
      const res = await fetch(
        isEdit ? `/api/admin/pages/${customPageForm.id}` : '/api/admin/pages',
        {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customPageForm),
        }
      );
      const data = (await res.json()) as {
        page?: CustomPageRecord;
        message?: string;
      };
      if (res.ok && data.page) {
        notify(
          'ok',
          isEdit
            ? `Updated /${data.page.slug}`
            : `Created dynamic page /${data.page.slug}`
        );
        handleEditCustomPage(data.page);
        const listRes = await fetch('/api/admin/pages');
        if (listRes.ok) {
          const ld = (await listRes.json()) as { pages: CustomPageRecord[] };
          setCustomPages(ld.pages || []);
        }
      } else {
        notify('err', data.message || 'Failed to save custom page.');
      }
    } finally {
      setCustomPageSaving(false);
    }
  };

  const handleDeleteCustomPage = async (id: number) => {
    if (!window.confirm('Delete this custom page permanently?')) return;
    const res = await fetch(`/api/admin/pages/${id}`, { method: 'DELETE' });
    if (res.ok) {
      notify('ok', 'Custom page deleted.');
      setCustomPages((prev) => prev.filter((p) => p.id !== id));
      if (customPageForm.id === id) setCustomPageForm(EMPTY_CUSTOM_PAGE_FORM);
    } else {
      notify('err', 'Failed to delete custom page.');
    }
  };

  // Built-in page dynamic content override
  const handleSavePageOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    setOverrideSaving(true);
    try {
      const res = await fetch('/api/admin/page-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(overrideForm),
      });
      const data = (await res.json()) as {
        override?: PageContentOverride;
        message?: string;
      };
      if (res.ok) {
        notify('ok', `Saved dynamic content for ${overrideForm.routeKey}`);
        const listRes = await fetch('/api/admin/page-content');
        if (listRes.ok) {
          const ld = (await listRes.json()) as {
            overrides: PageContentOverride[];
          };
          setPageOverrides(ld.overrides || []);
        }
      } else {
        notify('err', data.message || 'Failed to save page content.');
      }
    } finally {
      setOverrideSaving(false);
    }
  };

  // SEO CRUD
  const startNewSeoPage = () => {
    setIsCreatingSeo(true);
    setSeoEditorStep(1);
    setSeoForm({
      routeKey: '',
      title: '',
      description: '',
      keywords: '',
      canonicalUrl: '',
      robots: 'index, follow',
      ogTitle: '',
      ogDescription: '',
      ogImage: '/assets/images/real/hotel_client_2.jpg',
      twitterTitle: '',
      twitterDescription: '',
      twitterImage: '/assets/images/real/hotel_client_2.jpg',
      jsonLd: '',
    });
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoForm.routeKey.trim()) {
      setSeoEditorStep(1);
      notify('err', 'Route Path (e.g. /summer-offer) is required.');
      return;
    }
    if (seoForm.jsonLd.trim()) {
      try {
        JSON.parse(seoForm.jsonLd);
      } catch {
        setSeoEditorStep(3);
        notify('err', 'JSON-LD contains invalid JSON syntax.');
        return;
      }
    }
    setSeoSaving(true);
    try {
      const res = await fetch('/api/admin/seo', {
        method: isCreatingSeo ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoForm),
      });
      const data = (await res.json().catch(() => ({}))) as {
        page?: MergedPageSeo;
        message?: string;
      };
      if (res.ok && data.page) {
        notify(
          'ok',
          isCreatingSeo
            ? `Created SEO page for ${data.page.routeKey}`
            : `Saved SEO for ${data.page.routeKey}`
        );
        const listRes = await fetch('/api/admin/seo');
        if (listRes.ok) {
          const ld = (await listRes.json()) as { pages: MergedPageSeo[] };
          setSeoPages(ld.pages || []);
          const refreshed =
            ld.pages.find((p) => p.routeKey === data.page!.routeKey) || data.page;
          loadSeoSelection(refreshed);
        } else {
          loadSeoSelection(data.page);
        }
      } else {
        notify('err', data.message || 'Failed to save SEO.');
      }
    } catch {
      notify('err', 'Network error while saving SEO settings.');
    } finally {
      setSeoSaving(false);
    }
  };

  const handleResetSeo = async (targetRouteKey?: string) => {
    const routeToDelete = targetRouteKey || seoForm.routeKey;
    if (!routeToDelete) return;
    const activePage = seoPages.find((p) => p.routeKey === routeToDelete);
    const isBuiltIn = activePage
      ? activePage.isBuiltIn
      : routeToDelete in BUILTIN_PAGE_LABELS;
    const msg = isBuiltIn
      ? `Reset custom SEO overrides for ${routeToDelete} to default?`
      : `Delete SEO entry for ${routeToDelete} permanently?`;
    if (!window.confirm(msg)) return;

    try {
      const res = await fetch(
        `/api/admin/seo?routeKey=${encodeURIComponent(routeToDelete)}`,
        { method: 'DELETE' }
      );
      const errData = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        notify(
          'ok',
          isBuiltIn
            ? `Reset ${routeToDelete} to default SEO.`
            : `Deleted SEO page ${routeToDelete}.`
        );
        if (previewSeo?.routeKey === routeToDelete) setPreviewSeo(null);
        const listRes = await fetch('/api/admin/seo');
        if (listRes.ok) {
          const ld = (await listRes.json()) as { pages: MergedPageSeo[] };
          setSeoPages(ld.pages || []);
          const nextSelection =
            ld.pages.find((p) => p.routeKey === routeToDelete) || ld.pages[0];
          if (nextSelection) loadSeoSelection(nextSelection);
        }
      } else {
        notify('err', errData.message || 'Failed to delete/reset SEO entry.');
      }
    } catch {
      notify('err', 'Network error while deleting SEO entry.');
    }
  };

  // Global Scripts
  const handleSaveScripts = async (e: React.FormEvent) => {
    e.preventDefault();
    setScriptsSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ headerScripts, footerScripts }),
      });
      const data = (await res.json()) as {
        settings?: { updatedAt: string | null };
        message?: string;
      };
      if (res.ok) {
        setScriptsUpdatedAt(data.settings?.updatedAt || new Date().toISOString());
        notify('ok', 'Global header & footer scripts saved.');
      } else {
        notify('err', data.message || 'Failed to save scripts.');
      }
    } finally {
      setScriptsSaving(false);
    }
  };

  // Branding
  const handleSaveBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setBrandingSaving(true);
    try {
      const res = await fetch('/api/admin/site-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(brandingForm),
      });
      const data = (await res.json()) as {
        branding?: SiteBrandingConfig;
        message?: string;
      };
      if (res.ok && data.branding) {
        setBrandingForm(data.branding);
        notify('ok', 'Site branding & contact settings saved.');
      } else {
        notify('err', data.message || 'Failed to save branding.');
      }
    } finally {
      setBrandingSaving(false);
    }
  };

  // Crawl & AI Files
  const handleSaveSeoFiles = async (e: React.FormEvent) => {
    e.preventDefault();
    setSeoFilesSaving(true);
    try {
      const res = await fetch('/api/admin/seo-files', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoFilesForm),
      });
      const data = (await res.json()) as {
        config?: SeoFilesConfig;
        robotsPreview?: string;
        llmsPreview?: string;
        message?: string;
      };
      if (res.ok && data.config) {
        setSeoFilesForm(data.config);
        setRobotsPreview(data.robotsPreview || '');
        setLlmsPreview(data.llmsPreview || '');
        notify('ok', 'Dynamic sitemap.xml, robots.txt & llms.txt updated.');
      } else {
        notify('err', data.message || 'Failed to save crawl files.');
      }
    } finally {
      setSeoFilesSaving(false);
    }
  };

  // Enquiries
  const handleUpdateEnquiryStatus = async (id: number, status: EnquiryStatus) => {
    const res = await fetch('/api/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      notify('ok', `Enquiry #${id} updated to ${status}.`);
    } else {
      notify('err', 'Failed to update enquiry status.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0d1014] text-white flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <i className="fa-solid fa-spinner fa-spin text-gold-400 text-2xl" />
          <p className="text-sm text-stone-300">Loading Dale View Admin...</p>
        </div>
      </div>
    );
  }

  if (!authConfigured) {
    return (
      <div className="min-h-screen bg-[#0d1014] text-white flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-[#161b21] border border-gold-500/30 rounded-3xl p-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Admin Setup Required
          </span>
          <h1 className="font-serif text-3xl text-white">Configure Admin Credentials</h1>
          <p className="text-sm text-stone-300 leading-relaxed">
            Set <code className="text-gold-300">ADMIN_PASSWORD</code> and{' '}
            <code className="text-gold-300">MYSQL_*</code> in{' '}
            <code className="text-gold-300">.env.local</code>, then restart the server.
          </p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0d1014] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#161b21] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-1.5">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/15 border border-gold-400/30 text-gold-400 flex items-center justify-center mx-auto mb-3">
              <i className="fa-solid fa-shield-halved text-lg" />
            </div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-400 font-bold block">
              Hotel Dale View CMS
            </span>
            <h1 className="font-serif text-3xl text-white">Admin Console</h1>
            <p className="text-xs text-stone-400">
              Sign in to manage All Pages, Blogs, SEO, Global Scripts &amp; Enquiries
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 font-semibold mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full bg-[#0d1014] border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-gold-400 focus:outline-none"
              />
            </div>
            {authError && <p className="text-xs text-rose-400 font-medium">{authError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-stone-400 hover:text-gold-400">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Computed paginated slices (ZERO scrollboxes!)
  const builtinEntries = Object.entries(BUILTIN_PAGE_LABELS);
  const sidebarQuickPaginated = paginateList(builtinEntries, sidebarQuickPage, 4);
  const overviewPagesPaginated = paginateList(builtinEntries, overviewPagesPage, 6);
  const overviewEnqPaginated = paginateList(enquiries, overviewEnquiriesPage, 3);
  const builtinRoutesPaginated = paginateList(builtinEntries, builtinRoutesPage, 5);
  const customPagesPaginated = paginateList(customPages, customPagesListPage, 4);

  const filteredBlogs = blogs.filter((b) => {
    const q = blogSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
  });
  const blogsPaginated = paginateList(filteredBlogs, blogsListPage, 4);

  const filteredFaqs = faqs.filter((f) => {
    const pageOk = faqPageFilter === 'all' || f.pageKey === faqPageFilter;
    const q = faqSearch.trim().toLowerCase();
    if (!q) return pageOk;
    return (
      pageOk &&
      (f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.pageKey.toLowerCase().includes(q))
    );
  });
  const faqsPaginated = paginateList(filteredFaqs, faqsListPage, 5);

  const filteredSeoPages = seoPages.filter((p) => {
    const q = seoSearch.trim().toLowerCase();
    if (!q) return true;
    const label = BUILTIN_PAGE_LABELS[p.routeKey] || '';
    return (
      p.routeKey.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      label.toLowerCase().includes(q)
    );
  });
  const seoRoutesPaginated = paginateList(filteredSeoPages, seoRoutesPage, 5);

  const llmsLines = (llmsPreview || '').split(/\r?\n/);
  const llmsPaginated = paginateList(llmsLines, llmsPreviewPage, 10);

  const publishedBlogsCount = blogs.filter((b) => b.status === 'published').length;
  const customSeoCount = seoPages.filter((p) => p.hasOverride).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;
  const publishedCustomPagesCount = customPages.filter(
    (p) => p.status === 'published'
  ).length;

  const filteredEnquiries = enquiries.filter((e) => {
    const statusOk = enquiryFilter === 'all' || e.status === enquiryFilter;
    const q = enquirySearch.trim().toLowerCase();
    if (!q) return statusOk;
    return (
      statusOk &&
      (e.name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        (e.email || '').toLowerCase().includes(q) ||
        (e.roomType || '').toLowerCase().includes(q))
    );
  });
  const enquiriesPaginated = paginateList(
    filteredEnquiries,
    enquiriesPage,
    enquiriesPageSize
  );

  const navItems: Array<{
    key: NavSection;
    label: string;
    icon: string;
    badge?: number | string;
    group: 'Content & Pages' | 'SEO & Scripts' | 'Operations';
  }> = [
    { key: 'overview', label: 'Overview', icon: 'fa-gauge-high', group: 'Content & Pages' },
    {
      key: 'pages',
      label: 'All Pages',
      icon: 'fa-layer-group',
      badge: seoPages.length + customPages.length,
      group: 'Content & Pages',
    },
    {
      key: 'blogs',
      label: 'Blogs',
      icon: 'fa-newspaper',
      badge: blogs.length,
      group: 'Content & Pages',
    },
    {
      key: 'faqs',
      label: 'FAQs Manager',
      icon: 'fa-circle-question',
      badge: faqs.length || undefined,
      group: 'Content & Pages',
    },
    {
      key: 'seo',
      label: 'Dynamic SEO',
      icon: 'fa-magnifying-glass-chart',
      badge: customSeoCount || undefined,
      group: 'SEO & Scripts',
    },
    {
      key: 'crawl',
      label: 'Robots & LLMs.txt',
      icon: 'fa-robot',
      group: 'SEO & Scripts',
    },
    {
      key: 'scripts',
      label: 'Header & Footer',
      icon: 'fa-code',
      group: 'SEO & Scripts',
    },
    {
      key: 'branding',
      label: 'Site Branding',
      icon: 'fa-sliders',
      group: 'Operations',
    },
    {
      key: 'enquiries',
      label: 'Enquiries',
      icon: 'fa-inbox',
      badge: newEnquiriesCount || enquiries.length,
      group: 'Operations',
    },
  ];

  const renderSidebarContent = (isMobileDrawer: boolean) => (
    <div className="flex flex-col justify-between min-h-full bg-[#0d1014] text-white">
      <div>
        {/* Sidebar Brand */}
        <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0"
            onClick={() => isMobileDrawer && setMobileSidebarOpen(false)}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-stone-950 font-serif font-bold text-base flex items-center justify-center shrink-0 shadow-lg shadow-gold-500/20">
              D
            </div>
            {(!sidebarCollapsed || isMobileDrawer) && (
              <div className="min-w-0">
                <div className="font-serif tracking-[0.18em] text-sm text-white uppercase truncate leading-none">
                  {brandingForm.brandName}
                </div>
                <div className="text-[9px] tracking-[0.22em] uppercase text-gold-400 font-semibold mt-1 truncate">
                  ADMIN CONSOLE
                </div>
              </div>
            )}
          </Link>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 text-stone-300 flex items-center justify-center cursor-pointer"
              aria-label="Close Sidebar"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              className="hidden lg:flex w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white items-center justify-center cursor-pointer"
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              <i
                className={`fa-solid ${
                  sidebarCollapsed ? 'fa-angles-right' : 'fa-angles-left'
                } text-xs`}
              />
            </button>
          )}
        </div>

        {/* Main Nav Links (No internal scroll!) */}
        <nav className="p-3 space-y-3.5">
          {(['Content & Pages', 'SEO & Scripts', 'Operations'] as const).map(
            (group) => (
              <div key={group} className="space-y-0.5">
                {(!sidebarCollapsed || isMobileDrawer) && (
                  <div className="px-3 pb-1 text-[10px] uppercase tracking-[0.22em] text-stone-500 font-bold">
                    {group}
                  </div>
                )}
                {navItems
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const active = activeSection === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => navigateTo(item.key)}
                        title={item.label}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-stone-950 shadow-md shadow-gold-500/20'
                            : 'text-stone-300 hover:text-white hover:bg-white/[0.06]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <i
                            className={`fa-solid ${item.icon} w-4 text-center shrink-0 ${
                              active ? 'text-stone-950' : 'text-gold-400'
                            }`}
                          />
                          {(!sidebarCollapsed || isMobileDrawer) && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>
                        {(!sidebarCollapsed || isMobileDrawer) &&
                          item.badge !== undefined && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                active
                                  ? 'bg-stone-950/20 text-stone-950'
                                  : 'bg-white/10 text-stone-300'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                      </button>
                    );
                  })}
              </div>
            )
          )}

          {/* Paginated Quick Page SEO in Sidebar (No scrollbox!) */}
          {(!sidebarCollapsed || isMobileDrawer) && (
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="px-2 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">
                  Quick SEO ({sidebarQuickPaginated.page}/{sidebarQuickPaginated.totalPages})
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={sidebarQuickPaginated.page <= 1}
                    onClick={() => setSidebarQuickPage((p) => Math.max(1, p - 1))}
                    className="w-6 h-6 rounded bg-white/5 hover:bg-white/15 text-stone-300 disabled:opacity-30 flex items-center justify-center text-[10px] cursor-pointer"
                    aria-label="Previous quick routes"
                  >
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button
                    type="button"
                    disabled={sidebarQuickPaginated.page >= sidebarQuickPaginated.totalPages}
                    onClick={() =>
                      setSidebarQuickPage((p) =>
                        Math.min(sidebarQuickPaginated.totalPages, p + 1)
                      )
                    }
                    className="w-6 h-6 rounded bg-white/5 hover:bg-white/15 text-stone-300 disabled:opacity-30 flex items-center justify-center text-[10px] cursor-pointer"
                    aria-label="Next quick routes"
                  >
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                </div>
              </div>
              <div className="space-y-0.5">
                {sidebarQuickPaginated.slice.map(([routeKey, label]) => (
                  <button
                    key={routeKey}
                    type="button"
                    onClick={() => openSeoForRoute(routeKey)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      activeSection === 'seo' && selectedRoute === routeKey
                        ? 'bg-white/10 text-gold-300 font-semibold'
                        : 'text-stone-400 hover:text-stone-200 hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate">{label}</span>
                    <span className="text-[10px] font-mono opacity-60 shrink-0">
                      {routeKey}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* Sidebar Bottom Actions */}
      <div className="p-3 border-t border-white/10 space-y-1.5">
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-stone-200"
        >
          <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-gold-400" />
          {(!sidebarCollapsed || isMobileDrawer) && <span>Open Live Website</span>}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-semibold text-rose-200 cursor-pointer"
        >
          <i className="fa-solid fa-right-from-bracket text-xs" />
          {(!sidebarCollapsed || isMobileDrawer) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  const meta = SECTION_META[activeSection];

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-900 flex overflow-x-hidden">
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-stone-800 bg-[#0d1014] transition-all duration-300 ${
          sidebarCollapsed ? 'w-[78px]' : 'w-[272px]'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile & Tablet Slide-Over Sidebar Drawer */}
      <div
        onClick={() => setMobileSidebarOpen(false)}
        className={`lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          mobileSidebarOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-[285px] max-w-[85vw] shadow-2xl transform transition-transform duration-300 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {renderSidebarContent(true)}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Toolbar */}
        <header className="bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl bg-[#111518] text-white flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              <i className="fa-solid fa-bars text-sm" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <i className={`fa-solid ${meta.icon} text-gold-600 text-sm hidden sm:inline`} />
                <h1 className="font-serif text-xl sm:text-2xl text-stone-900 truncate">
                  {meta.label}
                </h1>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 truncate hidden sm:block">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadAllData}
              disabled={refreshing}
              className="px-3 sm:px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <i
                className={`fa-solid fa-rotate text-[11px] text-gold-700 ${
                  refreshing ? 'fa-spin' : ''
                }`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="px-3 sm:px-4 py-2 rounded-xl bg-[#111518] hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <i className="fa-solid fa-globe text-[11px] text-gold-400" />
              <span className="hidden md:inline">View Site</span>
            </Link>
          </div>
        </header>

        {/* Toast Alert */}
        {toast && (
          <div className="px-4 sm:px-6 lg:px-8 pt-4">
            <div
              className={`px-4 py-3 rounded-xl text-xs font-semibold border flex items-center justify-between shadow-sm ${
                toast.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-rose-50 border-rose-300 text-rose-800'
              }`}
            >
              <span>{toast.text}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="ml-4 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>
        )}

        {/* Active Section Body */}
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto flex-1">
          {/* 1. OVERVIEW */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Total Website Pages',
                    value: seoPages.length + publishedCustomPagesCount,
                    sub: `${seoPages.length} built-in + ${publishedCustomPagesCount} custom`,
                    icon: 'fa-layer-group',
                    action: () => navigateTo('pages'),
                  },
                  {
                    label: 'Published Blogs',
                    value: publishedBlogsCount,
                    sub: `${blogs.length} total articles`,
                    icon: 'fa-newspaper',
                    action: () => navigateTo('blogs'),
                  },
                  {
                    label: 'Custom SEO Overrides',
                    value: customSeoCount,
                    sub: `${seoPages.length} routes tracked`,
                    icon: 'fa-magnifying-glass-chart',
                    action: () => navigateTo('seo'),
                  },
                  {
                    label: 'Guest Enquiries',
                    value: enquiries.length,
                    sub: `${newEnquiriesCount} unread / new`,
                    icon: 'fa-inbox',
                    action: () => navigateTo('enquiries'),
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.action}
                    className="text-left bg-white border border-stone-200/90 hover:border-gold-400 rounded-2xl p-5 shadow-sm transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-stone-500">
                        {card.label}
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                        <i className={`fa-solid ${card.icon} text-sm`} />
                      </span>
                    </div>
                    <div className="font-serif text-3xl text-stone-900 mt-2">
                      {card.value}
                    </div>
                    <div className="text-[11px] text-stone-500 mt-1">{card.sub}</div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-stone-900">
                      All Website Pages
                    </h2>
                    <button
                      type="button"
                      onClick={() => navigateTo('pages')}
                      className="text-xs font-bold text-gold-700 hover:underline cursor-pointer"
                    >
                      Manage All →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {overviewPagesPaginated.slice.map(([routeKey, label]) => {
                      const seo = seoPages.find((p) => p.routeKey === routeKey);
                      return (
                        <div
                          key={routeKey}
                          className="p-3 rounded-xl border border-stone-200 flex items-center justify-between gap-2 hover:border-gold-400/70 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-stone-900 truncate">
                              {label}
                            </div>
                            <div className="text-[11px] text-stone-400 font-mono truncate">
                              {routeKey}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {seo?.hasOverride && (
                              <span
                                className="w-2 h-2 rounded-full bg-emerald-500"
                                title="Custom SEO active"
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => openSeoForRoute(routeKey)}
                              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-gold-500 hover:text-white text-[11px] font-semibold text-stone-700 transition-colors cursor-pointer"
                            >
                              SEO
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <PaginationBar
                    page={overviewPagesPaginated.page}
                    totalPages={overviewPagesPaginated.totalPages}
                    totalItems={builtinEntries.length}
                    startIndex={overviewPagesPaginated.startIndex}
                    endIndex={overviewPagesPaginated.endIndex}
                    onPageChange={setOverviewPagesPage}
                  />
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3">
                    <h2 className="font-serif text-xl text-stone-900">
                      Crawl, Scripts &amp; Branding
                    </h2>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                        <span>Global Header &amp; Footer</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            headerScripts.trim() || footerScripts.trim()
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-stone-200 text-stone-600'
                          }`}
                        >
                          {headerScripts.trim() || footerScripts.trim() ? 'Active' : 'Empty'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                        <span>Sitemap, Robots &amp; LLMs.txt</span>
                        <button
                          type="button"
                          onClick={() => navigateTo('crawl')}
                          className="text-gold-700 font-bold hover:underline cursor-pointer"
                        >
                          Configure →
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                        <span>Hotline</span>
                        <span className="font-semibold text-stone-800">
                          {brandingForm.phoneDisplay}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif text-xl text-stone-900">
                        Recent Enquiries
                      </h2>
                      <button
                        type="button"
                        onClick={() => navigateTo('enquiries')}
                        className="text-xs font-bold text-gold-700 hover:underline cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    {enquiries.length === 0 ? (
                      <p className="text-xs text-stone-500 py-4">
                        No enquiries stored in MySQL yet.
                      </p>
                    ) : (
                      <>
                        <div className="space-y-2">
                          {overviewEnqPaginated.slice.map((enq) => (
                            <div
                              key={enq.id}
                              className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-stone-900 truncate">
                                  {enq.name} • {enq.phone}
                                </div>
                                <div className="text-[11px] text-stone-500 truncate">
                                  {enq.roomType || enq.enquiryType}
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded-full bg-gold-100 text-gold-800 text-[10px] font-bold uppercase shrink-0">
                                {enq.status}
                              </span>
                            </div>
                          ))}
                        </div>
                        <PaginationBar
                          compact
                          page={overviewEnqPaginated.page}
                          totalPages={overviewEnqPaginated.totalPages}
                          totalItems={enquiries.length}
                          startIndex={overviewEnqPaginated.startIndex}
                          endIndex={overviewEnqPaginated.endIndex}
                          onPageChange={setOverviewEnquiriesPage}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ALL PAGES & DYNAMIC CMS */}
          {activeSection === 'pages' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-xl bg-white border border-stone-200 p-1">
                  <button
                    type="button"
                    onClick={() => setPagesSubTab('builtin')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                      pagesSubTab === 'builtin'
                        ? 'bg-[#111518] text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Built-in Pages ({builtinEntries.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPagesSubTab('custom')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                      pagesSubTab === 'custom'
                        ? 'bg-[#111518] text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Custom Dynamic Pages ({customPages.length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCustomPageForm(EMPTY_CUSTOM_PAGE_FORM);
                    setCustomPageEditorStep(1);
                    setPagesSubTab('custom');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  + Create New Dynamic Page
                </button>
              </div>

              {pagesSubTab === 'builtin' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Paginated Built-in Routes */}
                  <div className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 space-y-3 h-fit">
                    <h2 className="font-serif text-xl text-stone-900">
                      Built-in Website Routes
                    </h2>
                    <div className="space-y-2">
                      {builtinRoutesPaginated.slice.map(([routeKey, label]) => {
                        const seo = seoPages.find((p) => p.routeKey === routeKey);
                        const hasContentOverride = pageOverrides.some(
                          (o) =>
                            o.routeKey === routeKey &&
                            (o.announcementText || o.customSectionHtml)
                        );
                        return (
                          <div
                            key={routeKey}
                            className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              overrideForm.routeKey === routeKey
                                ? 'border-gold-500 bg-gold-50/40'
                                : 'border-stone-200'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-stone-900 truncate">
                                  {label}
                                </span>
                                {seo?.hasOverride && (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold uppercase">
                                    SEO
                                  </span>
                                )}
                                {hasContentOverride && (
                                  <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[9px] font-bold uppercase">
                                    Banner
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-stone-400 font-mono truncate">
                                {routeKey}
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  selectPageOverride(routeKey, pageOverrides)
                                }
                                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-stone-800 cursor-pointer"
                              >
                                Dynamic Section
                              </button>
                              <button
                                type="button"
                                onClick={() => openSeoForRoute(routeKey)}
                                className="px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500 hover:text-white text-xs font-semibold text-gold-800 transition-colors cursor-pointer"
                              >
                                Edit SEO
                              </button>
                              <Link
                                href={routeKey}
                                target="_blank"
                                className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs text-stone-600 hover:text-stone-900"
                              >
                                <i className="fa-solid fa-arrow-up-right-from-square" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <PaginationBar
                      page={builtinRoutesPaginated.page}
                      totalPages={builtinRoutesPaginated.totalPages}
                      totalItems={builtinEntries.length}
                      startIndex={builtinRoutesPaginated.startIndex}
                      endIndex={builtinRoutesPaginated.endIndex}
                      onPageChange={setBuiltinRoutesPage}
                    />
                  </div>

                  {/* Dynamic Announcement / Custom Section Editor */}
                  <form
                    onSubmit={handleSavePageOverride}
                    className="lg:col-span-6 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4 h-fit"
                  >
                    <div className="border-b border-stone-100 pb-3">
                      <span className="text-[10px] uppercase tracking-widest text-gold-700 font-bold">
                        Dynamic Content Add-on
                      </span>
                      <h2 className="font-serif text-2xl text-stone-900 font-mono">
                        {overrideForm.routeKey}
                      </h2>
                      <p className="text-xs text-stone-500 mt-1">
                        Add a dynamic promo strip or custom HTML section onto this route.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Promo / Announcement Strip
                      </label>
                      <input
                        type="text"
                        value={overrideForm.announcementText}
                        onChange={(e) =>
                          setOverrideForm({
                            ...overrideForm,
                            announcementText: e.target.value,
                          })
                        }
                        placeholder="e.g. Winter Snowfall Offer: 15% Off Direct Bookings!"
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Custom Section Heading
                      </label>
                      <input
                        type="text"
                        value={overrideForm.customSectionTitle}
                        onChange={(e) =>
                          setOverrideForm({
                            ...overrideForm,
                            customSectionTitle: e.target.value,
                          })
                        }
                        placeholder="e.g. Seasonal Package Highlights"
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Custom Section HTML / Content
                      </label>
                      <textarea
                        rows={6}
                        value={overrideForm.customSectionHtml}
                        onChange={(e) =>
                          setOverrideForm({
                            ...overrideForm,
                            customSectionHtml: e.target.value,
                          })
                        }
                        placeholder="<p>Add custom seasonal offers, package details, or widgets...</p>"
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs font-mono"
                      />
                    </div>

                    <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={overrideForm.isActive}
                        onChange={(e) =>
                          setOverrideForm({
                            ...overrideForm,
                            isActive: e.target.checked,
                          })
                        }
                      />
                      <span>Enable dynamic add-on on this page</span>
                    </label>

                    <button
                      type="submit"
                      disabled={overrideSaving}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                    >
                      {overrideSaving ? 'Saving...' : 'Save Page Content Add-on'}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Paginated Custom Pages List */}
                  <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-4 space-y-3 h-fit">
                    <h2 className="font-serif text-xl text-stone-900">
                      Custom Dynamic Pages
                    </h2>
                    {customPages.length === 0 ? (
                      <p className="text-xs text-stone-500 py-6 text-center">
                        No custom pages yet. Create landing pages like{' '}
                        <code>/manali-honeymoon-packages</code>.
                      </p>
                    ) : (
                      <>
                        <div className="space-y-2">
                          {customPagesPaginated.slice.map((cp) => (
                            <div
                              key={cp.id}
                              className={`p-3 rounded-xl border ${
                                customPageForm.id === cp.id
                                  ? 'border-gold-500 bg-gold-50/60'
                                  : 'border-stone-200'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEditCustomPage(cp)}
                                  className="text-left flex-1 min-w-0 cursor-pointer"
                                >
                                  <div className="text-sm font-semibold text-stone-900 truncate">
                                    {cp.title}
                                  </div>
                                  <div className="text-[11px] text-stone-500 font-mono truncate">
                                    /{cp.slug}
                                  </div>
                                </button>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                                    cp.status === 'published'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {cp.status}
                                </span>
                              </div>
                              <div className="mt-2 flex items-center justify-between text-[11px]">
                                <span className="text-stone-400">
                                  {cp.showInNav ? 'In Nav Menu' : 'Hidden from Nav'}
                                </span>
                                <div className="flex items-center gap-2">
                                  {cp.status === 'published' && (
                                    <Link
                                      href={`/${cp.slug}`}
                                      target="_blank"
                                      className="text-gold-700 hover:underline"
                                    >
                                      View
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCustomPage(cp.id)}
                                    className="text-rose-600 hover:underline cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <PaginationBar
                          compact
                          page={customPagesPaginated.page}
                          totalPages={customPagesPaginated.totalPages}
                          totalItems={customPages.length}
                          startIndex={customPagesPaginated.startIndex}
                          endIndex={customPagesPaginated.endIndex}
                          onPageChange={setCustomPagesListPage}
                        />
                      </>
                    )}
                  </div>

                  {/* Paginated Custom Page Editor */}
                  <form
                    onSubmit={handleSaveCustomPage}
                    className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4 h-fit"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                      <h2 className="font-serif text-2xl text-stone-900">
                        {customPageForm.id
                          ? `Edit Page /${customPageForm.slug}`
                          : 'Create Dynamic Page'}
                      </h2>
                      <select
                        value={customPageForm.status}
                        onChange={(e) =>
                          setCustomPageForm({
                            ...customPageForm,
                            status: e.target.value as CustomPageStatus,
                          })
                        }
                        className="bg-stone-50 border border-stone-300 rounded-lg px-3 py-1.5 text-xs font-bold uppercase"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>

                    {customPageEditorStep === 1 ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                              Page Title *
                            </label>
                            <input
                              type="text"
                              value={customPageForm.title}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  title: e.target.value,
                                })
                              }
                              placeholder="e.g. Manali Honeymoon Packages"
                              className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                              Route Slug
                            </label>
                            <input
                              type="text"
                              value={customPageForm.slug}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  slug: e.target.value,
                                })
                              }
                              placeholder="honeymoon-packages"
                              className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                              Hero Badge
                            </label>
                            <input
                              type="text"
                              value={customPageForm.heroBadge}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  heroBadge: e.target.value,
                                })
                              }
                              className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                              Hero Background Image
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={customPageForm.heroImage}
                                onChange={(e) =>
                                  setCustomPageForm({
                                    ...customPageForm,
                                    heroImage: e.target.value,
                                  })
                                }
                                className="flex-1 min-w-0 border border-stone-300 rounded-xl px-3 py-2 text-xs font-mono"
                              />
                              <select
                                value=""
                                onChange={(e) =>
                                  e.target.value &&
                                  setCustomPageForm({
                                    ...customPageForm,
                                    heroImage: e.target.value,
                                  })
                                }
                                className="border border-stone-300 rounded-xl px-2 py-2 text-xs bg-stone-50"
                              >
                                <option value="">Presets...</option>
                                {IMAGE_PRESETS.map((img) => (
                                  <option key={img} value={img}>
                                    {img.replace('/assets/images/', '')}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                            Hero Subtitle
                          </label>
                          <input
                            type="text"
                            value={customPageForm.subtitle}
                            onChange={(e) =>
                              setCustomPageForm({
                                ...customPageForm,
                                subtitle: e.target.value,
                              })
                            }
                            className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                            Page Content * (Markdown or HTML)
                          </label>
                          <textarea
                            rows={6}
                            value={customPageForm.content}
                            onChange={(e) =>
                              setCustomPageForm({
                                ...customPageForm,
                                content: e.target.value,
                              })
                            }
                            className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl bg-stone-50 border border-stone-200">
                          <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                            <input
                              type="checkbox"
                              checked={customPageForm.showInNav}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  showInNav: e.target.checked,
                                })
                              }
                            />
                            <span>Show link in Drawer, Mobile Menu &amp; Footer</span>
                          </label>
                          {customPageForm.showInNav && (
                            <input
                              type="text"
                              value={customPageForm.navLabel}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  navLabel: e.target.value,
                                })
                              }
                              placeholder="Menu Label (defaults to Title)"
                              className="border border-stone-300 rounded-lg px-3 py-1.5 text-xs flex-1 min-w-[180px]"
                            />
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              SEO Title
                            </label>
                            <input
                              type="text"
                              value={customPageForm.seoTitle}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  seoTitle: e.target.value,
                                })
                              }
                              className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-stone-700 mb-1">
                              SEO Keywords
                            </label>
                            <input
                              type="text"
                              value={customPageForm.seoKeywords}
                              onChange={(e) =>
                                setCustomPageForm({
                                  ...customPageForm,
                                  seoKeywords: e.target.value,
                                })
                              }
                              className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">
                            Meta Description
                          </label>
                          <textarea
                            rows={2}
                            value={customPageForm.seoDescription}
                            onChange={(e) =>
                              setCustomPageForm({
                                ...customPageForm,
                                seoDescription: e.target.value,
                              })
                            }
                            className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-stone-700 mb-1">
                            Custom JSON-LD (optional)
                          </label>
                          <textarea
                            rows={4}
                            value={customPageForm.jsonLd}
                            onChange={(e) =>
                              setCustomPageForm({
                                ...customPageForm,
                                jsonLd: e.target.value,
                              })
                            }
                            className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs font-mono"
                          />
                        </div>
                      </div>
                    )}

                    <PaginationBar
                      page={customPageEditorStep}
                      totalPages={2}
                      totalItems={2}
                      startIndex={0}
                      endIndex={1}
                      pageLabels={['Page Content', 'Navigation & SEO']}
                      onPageChange={setCustomPageEditorStep}
                    />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={customPageSaving}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                      >
                        {customPageSaving
                          ? 'Saving Page...'
                          : customPageForm.id
                          ? 'Update Dynamic Page'
                          : 'Publish Dynamic Page'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* 3. BLOGS MANAGER */}
          {activeSection === 'blogs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-4 space-y-3 h-fit">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl text-stone-900">Blog Posts</h2>
                  <button
                    type="button"
                    onClick={() => {
                      setBlogForm(EMPTY_BLOG_FORM);
                      setBlogEditorStep(1);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-white text-xs font-bold cursor-pointer"
                  >
                    + New Post
                  </button>
                </div>

                <input
                  type="search"
                  value={blogSearch}
                  onChange={(e) => {
                    setBlogSearch(e.target.value);
                    setBlogsListPage(1);
                  }}
                  placeholder="Search posts..."
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs"
                />

                {filteredBlogs.length === 0 ? (
                  <p className="text-xs text-stone-500 py-6 text-center">
                    No blog posts found.
                  </p>
                ) : (
                  <>
                    <div className="space-y-2">
                      {blogsPaginated.slice.map((post) => (
                        <div
                          key={post.id}
                          className={`p-3 rounded-xl border transition-all ${
                            blogForm.id === post.id
                              ? 'border-gold-500 bg-gold-50/60'
                              : 'border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditBlog(post)}
                              className="text-left flex-1 min-w-0 cursor-pointer"
                            >
                              <div className="text-sm font-semibold text-stone-900 truncate">
                                {post.title}
                              </div>
                              <div className="text-[11px] text-stone-500 truncate">
                                /blog/{post.slug}
                              </div>
                            </button>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                                post.status === 'published'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {post.status}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
                            <span className="truncate">{post.category}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEditBlog(post)}
                                className="text-stone-700 hover:text-gold-700 font-medium cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setPreviewBlog(post)}
                                className="text-stone-700 hover:text-gold-700 font-medium cursor-pointer"
                              >
                                Read
                              </button>
                              {post.status === 'published' && (
                                <Link
                                  href={`/blog/${post.slug}`}
                                  target="_blank"
                                  className="text-gold-700 hover:underline"
                                >
                                  Live ↗
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteBlog(post.id)}
                                className="text-rose-600 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <PaginationBar
                      compact
                      page={blogsPaginated.page}
                      totalPages={blogsPaginated.totalPages}
                      totalItems={filteredBlogs.length}
                      startIndex={blogsPaginated.startIndex}
                      endIndex={blogsPaginated.endIndex}
                      onPageChange={setBlogsListPage}
                    />
                  </>
                )}
              </div>

              {/* Paginated Blog Editor */}
              <form
                onSubmit={handleSaveBlog}
                className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5 h-fit"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                  <h2 className="font-serif text-2xl text-stone-900">
                    {blogForm.id ? `Edit Post #${blogForm.id}` : 'Create New Blog Post'}
                  </h2>
                  <div className="flex items-center gap-2">
                    {blogForm.id !== null && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBlog(blogForm.id!)}
                        className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                      >
                        Delete
                      </button>
                    )}
                    <select
                      value={blogForm.status}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, status: e.target.value as BlogStatus })
                      }
                      className="bg-stone-50 border border-stone-300 rounded-lg px-3 py-1.5 text-xs font-bold uppercase text-stone-800"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                {blogEditorStep === 1 ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Post Title *
                        </label>
                        <input
                          type="text"
                          value={blogForm.title}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, title: e.target.value })
                          }
                          placeholder="e.g. Best Time to Visit Manali & Simsa Village"
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          URL Slug
                        </label>
                        <input
                          type="text"
                          value={blogForm.slug}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, slug: e.target.value })
                          }
                          placeholder="best-time-to-visit-manali"
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Category
                        </label>
                        <input
                          type="text"
                          value={blogForm.category}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, category: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Author
                        </label>
                        <input
                          type="text"
                          value={blogForm.author}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, author: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Tags
                        </label>
                        <input
                          type="text"
                          value={blogForm.tags}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, tags: e.target.value })
                          }
                          placeholder="Manali, Simsa, Snowfall"
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Cover Image URL
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={blogForm.coverImage}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, coverImage: e.target.value })
                          }
                          className="flex-1 min-w-0 border border-stone-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                        />
                        <select
                          value=""
                          onChange={(e) =>
                            e.target.value &&
                            setBlogForm({ ...blogForm, coverImage: e.target.value })
                          }
                          className="border border-stone-300 rounded-xl px-3 py-2 text-xs bg-stone-50"
                        >
                          <option value="">Choose Hotel Asset...</option>
                          {IMAGE_PRESETS.map((img) => (
                            <option key={img} value={img}>
                              {img.replace('/assets/images/', '')}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Excerpt / Summary
                      </label>
                      <textarea
                        rows={2}
                        value={blogForm.excerpt}
                        onChange={(e) =>
                          setBlogForm({ ...blogForm, excerpt: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Article Content * (CKEditor 5 — Rich Text &amp; HTML Source)
                      </label>
                      <BlogCkEditor
                        value={blogForm.content}
                        onChange={(html) =>
                          setBlogForm((prev) => ({ ...prev, content: html }))
                        }
                        placeholder="Write your Manali travel guide, headings, lists, links, or tables..."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#faf8f5] border border-stone-200 space-y-1">
                      <div className="text-[11px] text-emerald-700 font-mono truncate">
                        {blogForm.canonicalUrl ||
                          `https://daleviewhotel.com/blog/${blogForm.slug || 'post-slug'}`}
                      </div>
                      <div className="text-base text-blue-800 font-medium">
                        {blogForm.seoTitle || blogForm.title || 'Article Title'}
                      </div>
                      <div className="text-xs text-stone-600">
                        {blogForm.seoDescription ||
                          blogForm.excerpt ||
                          'Meta description preview...'}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          SEO Title ({(blogForm.seoTitle || blogForm.title).length}/60)
                        </label>
                        <input
                          type="text"
                          value={blogForm.seoTitle}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, seoTitle: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          SEO Keywords
                        </label>
                        <input
                          type="text"
                          value={blogForm.seoKeywords}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, seoKeywords: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Meta Description (
                        {(blogForm.seoDescription || blogForm.excerpt).length}/160)
                      </label>
                      <textarea
                        rows={2}
                        value={blogForm.seoDescription}
                        onChange={(e) =>
                          setBlogForm({
                            ...blogForm,
                            seoDescription: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          OG Title
                        </label>
                        <input
                          type="text"
                          value={blogForm.ogTitle}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, ogTitle: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          OG Image URL
                        </label>
                        <input
                          type="text"
                          value={blogForm.ogImage}
                          onChange={(e) =>
                            setBlogForm({ ...blogForm, ogImage: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Canonical URL
                        </label>
                        <input
                          type="text"
                          value={blogForm.canonicalUrl}
                          onChange={(e) =>
                            setBlogForm({
                              ...blogForm,
                              canonicalUrl: e.target.value,
                            })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <PaginationBar
                  page={blogEditorStep}
                  totalPages={2}
                  totalItems={2}
                  startIndex={0}
                  endIndex={1}
                  pageLabels={['Article Content', 'SEO & Open Graph']}
                  onPageChange={setBlogEditorStep}
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={blogSaving}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {blogSaving
                      ? 'Saving...'
                      : blogForm.id
                      ? 'Update Blog Post'
                      : 'Publish / Save Post'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3B. DYNAMIC FAQS MANAGER */}
          {activeSection === 'faqs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-4 space-y-3 h-fit">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-xl text-stone-900">
                    FAQs ({filteredFaqs.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setFaqForm({
                        ...EMPTY_FAQ_FORM,
                        pageKey: faqPageFilter === 'all' ? '/' : faqPageFilter,
                        sortOrder:
                          faqs.filter(
                            (f) =>
                              f.pageKey === (faqPageFilter === 'all' ? '/' : faqPageFilter)
                          ).length + 1,
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-white text-xs font-bold cursor-pointer"
                  >
                    + New FAQ
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={faqPageFilter}
                    onChange={(e) => {
                      setFaqPageFilter(e.target.value);
                      setFaqsListPage(1);
                    }}
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs bg-stone-50"
                  >
                    <option value="all">All Pages ({faqs.length})</option>
                    {FAQ_PAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="search"
                    value={faqSearch}
                    onChange={(e) => {
                      setFaqSearch(e.target.value);
                      setFaqsListPage(1);
                    }}
                    placeholder="Search FAQs..."
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                {filteredFaqs.length === 0 ? (
                  <p className="text-xs text-stone-500 py-6 text-center">
                    No FAQs match this filter.
                  </p>
                ) : (
                  <>
                    <div className="space-y-2">
                      {faqsPaginated.slice.map((item) => (
                        <div
                          key={item.id}
                          className={`p-3 rounded-xl border transition-all ${
                            faqForm.id === item.id
                              ? 'border-gold-500 bg-gold-50/60'
                              : 'border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditFaq(item)}
                              className="text-left flex-1 min-w-0 cursor-pointer"
                            >
                              <div className="text-xs font-semibold text-stone-900 line-clamp-2">
                                {item.question}
                              </div>
                              <div className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                                {item.answer}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleFaqActive(item)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 cursor-pointer ${
                                item.isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-stone-200 text-stone-600'
                              }`}
                            >
                              {item.isActive ? 'Active' : 'Hidden'}
                            </button>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
                            <span className="font-mono">
                              {item.pageKey} • #{item.sortOrder}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEditFaq(item)}
                                className="text-stone-700 hover:text-gold-700 font-medium cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteFaq(item.id)}
                                className="text-rose-600 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <PaginationBar
                      compact
                      page={faqsPaginated.page}
                      totalPages={faqsPaginated.totalPages}
                      totalItems={filteredFaqs.length}
                      startIndex={faqsPaginated.startIndex}
                      endIndex={faqsPaginated.endIndex}
                      onPageChange={setFaqsListPage}
                    />
                  </>
                )}
              </div>

              <form
                onSubmit={handleSaveFaq}
                className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4 h-fit"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold-700 font-bold">
                      Dynamic Website FAQs + FAQPage Schema
                    </span>
                    <h2 className="font-serif text-2xl text-stone-900">
                      {faqForm.id ? `Edit FAQ #${faqForm.id}` : 'Add New FAQ'}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={faqForm.pageKey || '/'}
                      target="_blank"
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium hover:bg-stone-50"
                    >
                      View Page ↗
                    </Link>
                    {faqForm.id !== null && (
                      <button
                        type="button"
                        onClick={() => handleDeleteFaq(faqForm.id!)}
                        className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Target Page *
                    </label>
                    <select
                      value={faqForm.pageKey}
                      onChange={(e) =>
                        setFaqForm({ ...faqForm, pageKey: e.target.value })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm bg-stone-50"
                    >
                      {FAQ_PAGE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={faqForm.sortOrder}
                      onChange={(e) =>
                        setFaqForm({
                          ...faqForm,
                          sortOrder: Number(e.target.value || 0),
                        })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Question *
                  </label>
                  <input
                    type="text"
                    required
                    value={faqForm.question}
                    onChange={(e) =>
                      setFaqForm({ ...faqForm, question: e.target.value })
                    }
                    placeholder="e.g. What is the check-in and check-out time?"
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Answer *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={faqForm.answer}
                    onChange={(e) =>
                      setFaqForm({ ...faqForm, answer: e.target.value })
                    }
                    placeholder="Write clear answer for guests and FAQPage rich snippet..."
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={faqForm.isActive}
                    onChange={(e) =>
                      setFaqForm({ ...faqForm, isActive: e.target.checked })
                    }
                  />
                  <span>Visible on website and included in &lt;head&gt; FAQPage JSON-LD</span>
                </label>

                <div className="flex justify-end gap-2 pt-2">
                  {faqForm.id !== null && (
                    <button
                      type="button"
                      onClick={() => setFaqForm(EMPTY_FAQ_FORM)}
                      className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold hover:bg-stone-50 cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={faqSaving}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {faqSaving ? 'Saving FAQ...' : faqForm.id ? 'Update FAQ' : 'Add FAQ'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 4. DYNAMIC PAGE SEO */}
          {activeSection === 'seo' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Mobile/Tablet Route Selector + Create SEO Page */}
              <div className="lg:hidden bg-white border border-stone-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-bold uppercase text-stone-700">
                    Select Page Route
                  </label>
                  <button
                    type="button"
                    onClick={startNewSeoPage}
                    className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-white text-xs font-bold cursor-pointer"
                  >
                    + New SEO Page
                  </button>
                </div>
                <select
                  value={isCreatingSeo ? '__new__' : selectedRoute}
                  onChange={(e) => {
                    if (e.target.value === '__new__') {
                      startNewSeoPage();
                      return;
                    }
                    const found = seoPages.find((p) => p.routeKey === e.target.value);
                    if (found) loadSeoSelection(found);
                  }}
                  className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono bg-stone-50"
                >
                  {isCreatingSeo && <option value="__new__">+ New SEO Route...</option>}
                  {seoPages.map((p) => (
                    <option key={p.routeKey} value={p.routeKey}>
                      {p.routeKey} {p.hasOverride ? '(Custom)' : '(Default)'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Paginated Desktop Route List */}
              <div className="hidden lg:block lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-4 space-y-3 h-fit">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <h2 className="font-serif text-xl text-stone-900">
                    Site Routes ({seoPages.length})
                  </h2>
                  <button
                    type="button"
                    onClick={startNewSeoPage}
                    className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-white text-xs font-bold cursor-pointer"
                  >
                    + New SEO Page
                  </button>
                </div>
                <input
                  type="search"
                  value={seoSearch}
                  onChange={(e) => {
                    setSeoSearch(e.target.value);
                    setSeoRoutesPage(1);
                  }}
                  placeholder="Search route or title..."
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-xs"
                />
                <div className="space-y-1.5">
                  {seoRoutesPaginated.slice.map((p) => (
                    <div
                      key={p.routeKey}
                      className={`px-3 py-2.5 rounded-xl border text-xs transition-all ${
                        !isCreatingSeo && selectedRoute === p.routeKey
                          ? 'border-gold-500 bg-gold-50/70 font-semibold text-stone-900'
                          : 'border-stone-200 hover:border-stone-300 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => loadSeoSelection(p)}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <span className="block font-semibold truncate">
                            {BUILTIN_PAGE_LABELS[p.routeKey] || p.routeKey}
                          </span>
                          <span className="block font-mono text-[11px] text-stone-400 truncate">
                            {p.routeKey}
                          </span>
                        </button>
                        {p.hasOverride ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                            {p.isBuiltIn ? 'MySQL' : 'Added'}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[10px] shrink-0">
                            Seed
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex items-center justify-end gap-2 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setPreviewSeo(p)}
                          className="text-stone-600 hover:text-gold-700 font-medium cursor-pointer"
                        >
                          Read
                        </button>
                        <button
                          type="button"
                          onClick={() => loadSeoSelection(p)}
                          className="text-stone-700 hover:text-gold-700 font-medium cursor-pointer"
                        >
                          Edit
                        </button>
                        {(p.hasOverride || !p.isBuiltIn) && (
                          <button
                            type="button"
                            onClick={() => handleResetSeo(p.routeKey)}
                            className="text-rose-600 hover:underline font-medium cursor-pointer"
                          >
                            {p.isBuiltIn ? 'Reset' : 'Delete'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <PaginationBar
                  compact
                  page={seoRoutesPaginated.page}
                  totalPages={seoRoutesPaginated.totalPages}
                  totalItems={filteredSeoPages.length}
                  startIndex={seoRoutesPaginated.startIndex}
                  endIndex={seoRoutesPaginated.endIndex}
                  onPageChange={setSeoRoutesPage}
                />
              </div>

              {/* Paginated SEO Editor (3 clean steps) */}
              <form
                onSubmit={handleSaveSeo}
                className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5 h-fit"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] uppercase tracking-widest text-gold-700 font-bold">
                      {isCreatingSeo ? 'Create New SEO Page' : 'Editing SEO For'}
                    </span>
                    {isCreatingSeo ? (
                      <input
                        type="text"
                        required
                        value={seoForm.routeKey}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, routeKey: e.target.value })
                        }
                        placeholder="/summer-manali-package"
                        className="mt-1 w-full max-w-sm border border-gold-400 rounded-xl px-3 py-1.5 text-sm font-mono text-stone-900"
                      />
                    ) : (
                      <h2 className="font-serif text-2xl text-stone-900 font-mono truncate">
                        {seoForm.routeKey}
                      </h2>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!isCreatingSeo && (
                      <>
                        <Link
                          href={seoForm.routeKey}
                          target="_blank"
                          className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium hover:bg-stone-50"
                        >
                          Open Page
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleResetSeo()}
                          className="px-3 py-1.5 rounded-lg border border-rose-300 text-rose-700 text-xs font-medium hover:bg-rose-50 cursor-pointer"
                        >
                          {seoPages.find((p) => p.routeKey === seoForm.routeKey)?.isBuiltIn
                            ? 'Reset Default'
                            : 'Delete SEO'}
                        </button>
                      </>
                    )}
                    {isCreatingSeo && (
                      <button
                        type="button"
                        onClick={() => {
                          const first = seoPages[0];
                          if (first) loadSeoSelection(first);
                          else setIsCreatingSeo(false);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium hover:bg-stone-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

                {seoEditorStep === 1 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#faf8f5] border border-stone-200 space-y-1">
                      <div className="text-[11px] text-emerald-700 font-mono truncate">
                        {seoForm.canonicalUrl ||
                          `https://daleviewhotel.com${seoForm.routeKey}`}
                      </div>
                      <div className="text-base text-blue-800 font-medium leading-snug">
                        {seoForm.title || 'Page Title'}
                      </div>
                      <div className="text-xs text-stone-600 leading-relaxed">
                        {seoForm.description || 'Meta description preview...'}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Meta Title ({seoForm.title.length} chars)
                      </label>
                      <input
                        type="text"
                        value={seoForm.title}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, title: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Meta Description ({seoForm.description.length} chars)
                      </label>
                      <textarea
                        rows={3}
                        value={seoForm.description}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, description: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Keywords
                        </label>
                        <input
                          type="text"
                          value={seoForm.keywords}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, keywords: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Robots
                        </label>
                        <input
                          type="text"
                          value={seoForm.robots}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, robots: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Canonical URL
                      </label>
                      <input
                        type="text"
                        value={seoForm.canonicalUrl}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, canonicalUrl: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                      />
                    </div>
                  </div>
                )}

                {seoEditorStep === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          OG Title
                        </label>
                        <input
                          type="text"
                          value={seoForm.ogTitle}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, ogTitle: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          OG Image
                        </label>
                        <input
                          type="text"
                          value={seoForm.ogImage}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, ogImage: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        OG Description
                      </label>
                      <textarea
                        rows={2}
                        value={seoForm.ogDescription}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, ogDescription: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Twitter Title
                        </label>
                        <input
                          type="text"
                          value={seoForm.twitterTitle}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, twitterTitle: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Twitter Image
                        </label>
                        <input
                          type="text"
                          value={seoForm.twitterImage}
                          onChange={(e) =>
                            setSeoForm({ ...seoForm, twitterImage: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Twitter Description
                      </label>
                      <textarea
                        rows={2}
                        value={seoForm.twitterDescription}
                        onChange={(e) =>
                          setSeoForm({
                            ...seoForm,
                            twitterDescription: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                )}

                {seoEditorStep === 3 && (
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase text-stone-700">
                      Schema.org JSON-LD (JSON object or array)
                    </label>
                    <textarea
                      rows={11}
                      value={seoForm.jsonLd}
                      onChange={(e) =>
                        setSeoForm({ ...seoForm, jsonLd: e.target.value })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs font-mono"
                    />
                  </div>
                )}

                <PaginationBar
                  page={seoEditorStep}
                  totalPages={3}
                  totalItems={3}
                  startIndex={0}
                  endIndex={1}
                  pageLabels={['Meta & SERP', 'OG & Twitter', 'JSON-LD']}
                  onPageChange={setSeoEditorStep}
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={seoSaving}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {seoSaving
                      ? 'Saving SEO...'
                      : isCreatingSeo
                      ? 'Create SEO Page'
                      : 'Save SEO Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 5. DYNAMIC SITEMAP, ROBOTS & LLMS.TXT (Paginated, Zero Scroll) */}
          {activeSection === 'crawl' && (
            <form onSubmit={handleSaveSeoFiles} className="space-y-6">
              <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <h2 className="font-serif text-2xl text-stone-900">
                      Dynamic Crawl &amp; AI Indexing Files
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      Synced dynamically with published Blogs, Custom Pages, and Page SEO.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/sitemap.xml"
                      target="_blank"
                      className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-mono font-semibold text-stone-800"
                    >
                      /sitemap.xml ↗
                    </Link>
                    <Link
                      href="/robots.txt"
                      target="_blank"
                      className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-mono font-semibold text-stone-800"
                    >
                      /robots.txt ↗
                    </Link>
                    <Link
                      href="/llms.txt"
                      target="_blank"
                      className="px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500 hover:text-white text-xs font-mono font-semibold text-gold-800 transition-colors"
                    >
                      /llms.txt ↗
                    </Link>
                  </div>
                </div>

                {crawlSectionPage === 1 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Canonical Site Base URL
                        </label>
                        <input
                          type="url"
                          value={seoFilesForm.siteUrl}
                          onChange={(e) =>
                            setSeoFilesForm({ ...seoFilesForm, siteUrl: e.target.value })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          Extra Sitemap URLs (one per line)
                        </label>
                        <textarea
                          rows={4}
                          value={seoFilesForm.extraSitemapUrls}
                          onChange={(e) =>
                            setSeoFilesForm({
                              ...seoFilesForm,
                              extraSitemapUrls: e.target.value,
                            })
                          }
                          placeholder="/special-offer"
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold uppercase text-stone-700">
                          robots.txt Override (leave blank for dynamic default)
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setSeoFilesForm({ ...seoFilesForm, customRobotsTxt: '' })
                          }
                          className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer"
                        >
                          Reset Default
                        </button>
                      </div>
                      <textarea
                        rows={5}
                        value={seoFilesForm.customRobotsTxt}
                        onChange={(e) =>
                          setSeoFilesForm({
                            ...seoFilesForm,
                            customRobotsTxt: e.target.value,
                          })
                        }
                        placeholder={robotsPreview}
                        className="w-full bg-[#111518] text-emerald-300 border border-stone-700 rounded-xl p-3.5 text-xs font-mono"
                      />
                      <pre className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[11px] font-mono text-stone-700 whitespace-pre-wrap break-words">
                        {robotsPreview}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                          LLMs.txt Generation Mode
                        </label>
                        <select
                          value={seoFilesForm.llmsMode}
                          onChange={(e) =>
                            setSeoFilesForm({
                              ...seoFilesForm,
                              llmsMode: e.target.value as 'auto' | 'custom',
                            })
                          }
                          className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
                        >
                          <option value="auto">
                            Auto-Generate Dynamically (Pages + Blogs + Contact)
                          </option>
                          <option value="custom">Custom Markdown Override</option>
                        </select>
                      </div>

                      {seoFilesForm.llmsMode === 'auto' ? (
                        <div>
                          <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                            Optional Extra Context for AI Crawlers
                          </label>
                          <textarea
                            rows={6}
                            value={seoFilesForm.llmsExtraNotes}
                            onChange={(e) =>
                              setSeoFilesForm({
                                ...seoFilesForm,
                                llmsExtraNotes: e.target.value,
                              })
                            }
                            placeholder="Check-in 1:00 PM, Check-out 11:00 AM, 32 balcony suites..."
                            className="w-full border border-stone-300 rounded-xl p-3 text-xs font-mono"
                          />
                        </div>
                      ) : (
                        <div>
                          <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                            Custom llms.txt Markdown
                          </label>
                          <textarea
                            rows={8}
                            value={seoFilesForm.customLlmsTxt}
                            onChange={(e) =>
                              setSeoFilesForm({
                                ...seoFilesForm,
                                customLlmsTxt: e.target.value,
                              })
                            }
                            className="w-full bg-[#111518] text-amber-200 border border-stone-700 rounded-xl p-3.5 text-xs font-mono"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase text-stone-700">
                        Live /llms.txt Preview (Paginated — Zero Scroll)
                      </div>
                      <pre className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] font-mono text-stone-700 whitespace-pre-wrap break-words">
                        {llmsPaginated.slice.join('\n')}
                      </pre>
                      <PaginationBar
                        compact
                        page={llmsPaginated.page}
                        totalPages={llmsPaginated.totalPages}
                        totalItems={llmsLines.length}
                        startIndex={llmsPaginated.startIndex}
                        endIndex={llmsPaginated.endIndex}
                        onPageChange={setLlmsPreviewPage}
                      />
                    </div>
                  </div>
                )}

                <PaginationBar
                  page={crawlSectionPage}
                  totalPages={2}
                  totalItems={2}
                  startIndex={0}
                  endIndex={1}
                  pageLabels={['Sitemap & Robots.txt', 'LLMs.txt']}
                  onPageChange={setCrawlSectionPage}
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={seoFilesSaving}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {seoFilesSaving
                      ? 'Saving Crawl Files...'
                      : 'Save Sitemap, Robots & LLMs.txt'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* 6. GLOBAL HEADER & FOOTER SCRIPTS (Paginated, Zero Scroll) */}
          {activeSection === 'scripts' && (
            <form
              onSubmit={handleSaveScripts}
              className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                  <h2 className="font-serif text-2xl text-stone-900">
                    Global Header &amp; Footer Scripts
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Injected globally across all pages into <code>&lt;head&gt;</code> and before <code>&lt;/body&gt;</code>.
                  </p>
                </div>
                {scriptsUpdatedAt && (
                  <span className="text-[11px] text-stone-500">
                    Last saved: {new Date(scriptsUpdatedAt).toLocaleString()}
                  </span>
                )}
              </div>

              {scriptsSectionPage === 1 ? (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-800">
                      Global Header Scripts (&lt;head&gt;)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setHeaderScripts((prev) =>
                            `${prev ? prev + '\n' : ''}<!-- Google Analytics (GA4) -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>`
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-medium text-stone-700 cursor-pointer"
                      >
                        + GA4 Snippet
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHeaderScripts((prev) =>
                            `${prev ? prev + '\n' : ''}<meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />`
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-medium text-stone-700 cursor-pointer"
                      >
                        + Search Console Meta
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={10}
                    value={headerScripts}
                    onChange={(e) => setHeaderScripts(e.target.value)}
                    placeholder="<!-- Paste Google Tag Manager, GA4, Meta Pixel, Search Console <meta>, or <script> tags -->"
                    className="w-full bg-[#111518] text-emerald-300 border border-stone-700 rounded-xl p-4 text-xs font-mono focus:border-gold-400 focus:outline-none"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-800">
                      Global Footer Scripts (&lt;/body&gt;)
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setFooterScripts((prev) =>
                          `${prev ? prev + '\n' : ''}<!-- Custom Footer Widget -->\n<script>\n  console.log('Dale View footer script loaded');\n</script>`
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-medium text-stone-700 cursor-pointer"
                    >
                      + Footer Template
                    </button>
                  </div>
                  <textarea
                    rows={10}
                    value={footerScripts}
                    onChange={(e) => setFooterScripts(e.target.value)}
                    placeholder="<!-- Paste chat widgets, GTM <noscript>, or footer <script> tags -->"
                    className="w-full bg-[#111518] text-amber-200 border border-stone-700 rounded-xl p-4 text-xs font-mono focus:border-gold-400 focus:outline-none"
                  />
                </div>
              )}

              <PaginationBar
                page={scriptsSectionPage}
                totalPages={2}
                totalItems={2}
                startIndex={0}
                endIndex={1}
                pageLabels={['Header (<head>)', 'Footer (</body>)']}
                onPageChange={setScriptsSectionPage}
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={scriptsSaving}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                >
                  {scriptsSaving ? 'Saving Scripts...' : 'Save Global Scripts'}
                </button>
              </div>
            </form>
          )}

          {/* 7. SITE BRANDING & CONTACT (Paginated, Zero Scroll) */}
          {activeSection === 'branding' && (
            <form
              onSubmit={handleSaveBranding}
              className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5"
            >
              <div className="border-b border-stone-100 pb-3">
                <h2 className="font-serif text-2xl text-stone-900">
                  Global Site Branding &amp; Contact Settings
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Updates Header, Slide-Out Drawer, Footer, Floating WhatsApp/Call Buttons &amp; Booking Modal globally.
                </p>
              </div>

              {brandingSectionPage === 1 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Brand Name
                      </label>
                      <input
                        type="text"
                        value={brandingForm.brandName}
                        onChange={(e) =>
                          setBrandingForm({ ...brandingForm, brandName: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Brand Subtitle
                      </label>
                      <input
                        type="text"
                        value={brandingForm.brandSub}
                        onChange={(e) =>
                          setBrandingForm({ ...brandingForm, brandSub: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Phone Display
                      </label>
                      <input
                        type="text"
                        value={brandingForm.phoneDisplay}
                        onChange={(e) =>
                          setBrandingForm({
                            ...brandingForm,
                            phoneDisplay: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Phone Link (tel:)
                      </label>
                      <input
                        type="text"
                        value={brandingForm.phoneRaw}
                        onChange={(e) =>
                          setBrandingForm({ ...brandingForm, phoneRaw: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        value={brandingForm.whatsappNumber}
                        onChange={(e) =>
                          setBrandingForm({
                            ...brandingForm,
                            whatsappNumber: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Reservations Email
                      </label>
                      <input
                        type="email"
                        value={brandingForm.email}
                        onChange={(e) =>
                          setBrandingForm({ ...brandingForm, email: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                        Property Address
                      </label>
                      <input
                        type="text"
                        value={brandingForm.address}
                        onChange={(e) =>
                          setBrandingForm({ ...brandingForm, address: e.target.value })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="text"
                        value={brandingForm.instagramUrl}
                        onChange={(e) =>
                          setBrandingForm({
                            ...brandingForm,
                            instagramUrl: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Facebook URL
                      </label>
                      <input
                        type="text"
                        value={brandingForm.facebookUrl}
                        onChange={(e) =>
                          setBrandingForm({
                            ...brandingForm,
                            facebookUrl: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        YouTube URL
                      </label>
                      <input
                        type="text"
                        value={brandingForm.youtubeUrl}
                        onChange={(e) =>
                          setBrandingForm({
                            ...brandingForm,
                            youtubeUrl: e.target.value,
                          })
                        }
                        className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Footer Brand Bio
                    </label>
                    <textarea
                      rows={3}
                      value={brandingForm.footerBio}
                      onChange={(e) =>
                        setBrandingForm({ ...brandingForm, footerBio: e.target.value })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Footer Copyright Line
                    </label>
                    <input
                      type="text"
                      value={brandingForm.copyrightText}
                      onChange={(e) =>
                        setBrandingForm({
                          ...brandingForm,
                          copyrightText: e.target.value,
                        })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              <PaginationBar
                page={brandingSectionPage}
                totalPages={2}
                totalItems={2}
                startIndex={0}
                endIndex={1}
                pageLabels={['Brand & Contact', 'Social & Footer']}
                onPageChange={setBrandingSectionPage}
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={brandingSaving}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer disabled:opacity-60"
                >
                  {brandingSaving ? 'Saving Settings...' : 'Save Site Branding'}
                </button>
              </div>
            </form>
          )}

          {/* 8. ENQUIRIES & BOOKINGS (Paginated, Zero Scroll) */}
          {activeSection === 'enquiries' && (
            <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'new', 'contacted', 'confirmed', 'cancelled'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setEnquiryFilter(st);
                          setEnquiriesPage(1);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                          enquiryFilter === st
                            ? 'bg-gold-500 text-white'
                            : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    value={enquirySearch}
                    onChange={(e) => {
                      setEnquirySearch(e.target.value);
                      setEnquiriesPage(1);
                    }}
                    placeholder="Search name, phone, email, room..."
                    className="w-full sm:w-56 border border-stone-300 rounded-xl px-3.5 py-2 text-xs"
                  />
                  <select
                    value={enquiriesPageSize}
                    onChange={(e) => {
                      setEnquiriesPageSize(Number(e.target.value));
                      setEnquiriesPage(1);
                    }}
                    className="border border-stone-300 rounded-xl px-2.5 py-2 text-xs bg-stone-50 font-semibold"
                    aria-label="Rows per page"
                  >
                    <option value={5}>5 / page</option>
                    <option value={10}>10 / page</option>
                    <option value={20}>20 / page</option>
                  </select>
                </div>
              </div>

              {filteredEnquiries.length === 0 ? (
                <p className="text-xs text-stone-500 py-10 text-center">
                  No enquiries match this filter.
                </p>
              ) : (
                <>
                  {/* Mobile & Tablet Card View */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
                    {enquiriesPaginated.slice.map((enq) => (
                      <div
                        key={enq.id}
                        className="p-4 rounded-2xl border border-stone-200 bg-[#faf8f5] space-y-3 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-bold text-stone-900 text-sm truncate">
                              #{enq.id} • {enq.name}
                            </div>
                            <div className="text-stone-600">{enq.phone}</div>
                            {enq.email && (
                              <div className="text-stone-500 break-all">{enq.email}</div>
                            )}
                          </div>
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleUpdateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryStatus
                              )
                            }
                            className="border border-stone-300 rounded-lg px-2 py-1 text-xs font-semibold bg-white shrink-0"
                          >
                            <option value="new">new</option>
                            <option value="contacted">contacted</option>
                            <option value="confirmed">confirmed</option>
                            <option value="cancelled">cancelled</option>
                          </select>
                        </div>
                        <div className="space-y-1 text-stone-700 border-t border-stone-200 pt-2 break-words">
                          <div>
                            <strong>Type:</strong> {enq.enquiryType} ({enq.source})
                          </div>
                          {enq.roomType && (
                            <div>
                              <strong>Room:</strong> {enq.roomType}
                            </div>
                          )}
                          {(enq.checkinDate || enq.checkoutDate) && (
                            <div>
                              <strong>Dates:</strong> {enq.checkinDate || '—'} →{' '}
                              {enq.checkoutDate || '—'}
                            </div>
                          )}
                          {enq.message && (
                            <div className="text-stone-600">
                              <strong>Note:</strong> {enq.message}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View (No horizontal scroll — fixed wrapping columns) */}
                  <div className="hidden lg:block">
                    <table className="w-full table-fixed text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-stone-200 text-stone-500 uppercase text-[11px]">
                          <th className="py-3 pr-3 w-[14%]">ID / Source</th>
                          <th className="py-3 pr-3 w-[18%]">Guest</th>
                          <th className="py-3 pr-3 w-[20%]">Stay / Details</th>
                          <th className="py-3 pr-3 w-[26%]">Message</th>
                          <th className="py-3 pr-3 w-[10%]">Email</th>
                          <th className="py-3 w-[12%]">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {enquiriesPaginated.slice.map((enq) => (
                          <tr key={enq.id} className="align-top">
                            <td className="py-3 pr-3 break-words">
                              <div className="font-bold text-stone-900">#{enq.id}</div>
                              <div className="text-stone-500">{enq.enquiryType}</div>
                              <div className="text-[10px] text-stone-400">{enq.source}</div>
                            </td>
                            <td className="py-3 pr-3 break-words">
                              <div className="font-semibold text-stone-900">{enq.name}</div>
                              <div className="text-stone-700">{enq.phone}</div>
                              {enq.email && (
                                <div className="text-stone-500 break-all">{enq.email}</div>
                              )}
                            </td>
                            <td className="py-3 pr-3 break-words">
                              {enq.roomType && (
                                <div className="font-medium text-stone-800">
                                  {enq.roomType}
                                </div>
                              )}
                              {(enq.checkinDate || enq.checkoutDate) && (
                                <div className="text-stone-600">
                                  {enq.checkinDate || '—'} → {enq.checkoutDate || '—'}
                                </div>
                              )}
                              {enq.guests && (
                                <div className="text-stone-500">{enq.guests}</div>
                              )}
                              {enq.mealPlan && (
                                <div className="text-stone-500">{enq.mealPlan}</div>
                              )}
                            </td>
                            <td className="py-3 pr-3 break-words">
                              <div className="text-stone-700 whitespace-pre-wrap">
                                {enq.message || '—'}
                              </div>
                              {enq.extraFields && enq.extraFields.length > 0 && (
                                <div className="mt-1 space-y-0.5 text-[11px] text-stone-500">
                                  {enq.extraFields.map((ef) => (
                                    <div key={ef.label}>
                                      <strong>{ef.label}:</strong> {ef.value}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </td>
                            <td className="py-3 pr-3">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  enq.emailSent
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-stone-100 text-stone-600'
                                }`}
                              >
                                {enq.emailSent ? 'Sent' : 'Not Sent'}
                              </span>
                            </td>
                            <td className="py-3">
                              <select
                                value={enq.status}
                                onChange={(e) =>
                                  handleUpdateEnquiryStatus(
                                    enq.id,
                                    e.target.value as EnquiryStatus
                                  )
                                }
                                className="w-full border border-stone-300 rounded-lg px-2 py-1 text-xs font-semibold bg-white"
                              >
                                <option value="new">new</option>
                                <option value="contacted">contacted</option>
                                <option value="confirmed">confirmed</option>
                                <option value="cancelled">cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <PaginationBar
                    page={enquiriesPaginated.page}
                    totalPages={enquiriesPaginated.totalPages}
                    totalItems={filteredEnquiries.length}
                    startIndex={enquiriesPaginated.startIndex}
                    endIndex={enquiriesPaginated.endIndex}
                    onPageChange={setEnquiriesPage}
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Blog Read / Preview Modal */}
      {previewBlog && (
        <div
          onClick={() => setPreviewBlog(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-gold-700 font-bold">
                  {previewBlog.category} • {previewBlog.status}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 mt-1">
                  {previewBlog.title}
                </h2>
                <p className="text-xs text-stone-400 font-mono mt-0.5">
                  /blog/{previewBlog.slug}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewBlog(null)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close Preview"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            {previewBlog.excerpt && (
              <p className="text-sm text-stone-600 italic">{previewBlog.excerpt}</p>
            )}

            <div className="max-h-[55vh] overflow-y-auto border-t border-stone-100 pt-3 pr-1">
              {/<(p|h[1-6]|ul|ol|div|blockquote|table|section|strong|em)\b/i.test(
                previewBlog.content
              ) ? (
                <div
                  className="space-y-3 text-sm text-stone-800 leading-relaxed [&_h2]:font-serif [&_h2]:text-xl [&_h2]:text-stone-900 [&_h3]:font-serif [&_h3]:text-lg [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-gold-600 [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-stone-200 [&_td]:p-2 [&_th]:border [&_th]:border-stone-200 [&_th]:p-2"
                  dangerouslySetInnerHTML={{ __html: previewBlog.content }}
                />
              ) : (
                <div className="text-sm text-stone-800 whitespace-pre-wrap leading-relaxed">
                  {previewBlog.content}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-stone-500">By {previewBlog.author}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleEditBlog(previewBlog);
                    setPreviewBlog(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-gold-500 text-stone-950 font-bold cursor-pointer"
                >
                  Edit Post
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewBlog(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SEO Read / Preview Modal */}
      {previewSeo && (
        <div
          onClick={() => setPreviewSeo(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-widest text-gold-700 font-bold">
                  {previewSeo.isBuiltIn ? 'Built-in Route' : 'Custom SEO Route'} •{' '}
                  {previewSeo.hasOverride ? 'MySQL Saved' : 'Default Seed'}
                </span>
                <h2 className="font-serif text-2xl text-stone-900 font-mono truncate mt-0.5">
                  {previewSeo.routeKey}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSeo(null)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close SEO Preview"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#faf8f5] border border-stone-200 space-y-1">
                <div className="text-[11px] text-emerald-700 font-mono truncate">
                  {previewSeo.canonicalUrl}
                </div>
                <div className="text-base text-blue-800 font-medium">
                  {previewSeo.title || '—'}
                </div>
                <div className="text-stone-600">{previewSeo.description || '—'}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl border border-stone-200">
                  <div className="font-bold text-stone-500 uppercase text-[10px]">Robots</div>
                  <div className="font-mono text-stone-800 mt-0.5">{previewSeo.robots}</div>
                </div>
                <div className="p-3 rounded-xl border border-stone-200">
                  <div className="font-bold text-stone-500 uppercase text-[10px]">Keywords</div>
                  <div className="text-stone-800 mt-0.5 break-words">
                    {previewSeo.keywords || '—'}
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-xl border border-stone-200 space-y-1">
                <div className="font-bold text-stone-500 uppercase text-[10px]">
                  Open Graph &amp; Twitter
                </div>
                <div>
                  <strong>OG Title:</strong> {previewSeo.ogTitle || '—'}
                </div>
                <div>
                  <strong>OG Desc:</strong> {previewSeo.ogDescription || '—'}
                </div>
                <div>
                  <strong>OG Image:</strong>{' '}
                  <span className="font-mono">{previewSeo.ogImage || '—'}</span>
                </div>
              </div>
              <div>
                <div className="font-bold text-stone-500 uppercase text-[10px] mb-1">
                  &lt;head&gt; JSON-LD Schemas
                </div>
                <pre className="bg-stone-900 text-emerald-300 rounded-xl p-3 text-[11px] overflow-x-auto max-h-48">
                  {previewSeo.jsonLd?.length
                    ? JSON.stringify(previewSeo.jsonLd, null, 2)
                    : '// No JSON-LD attached'}
                </pre>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  loadSeoSelection(previewSeo);
                  setPreviewSeo(null);
                }}
                className="px-4 py-2 rounded-xl bg-gold-500 text-stone-950 font-bold cursor-pointer"
              >
                Edit SEO
              </button>
              <button
                type="button"
                onClick={() => setPreviewSeo(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
