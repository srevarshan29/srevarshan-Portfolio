import { defaultPortfolioContent } from "@/lib/content/defaults";
import type {
  AboutContent,
  Certification,
  ContactContent,
  ExperienceItem,
  HeroContent,
  PortfolioContent,
  Project,
  SecurityLabArea,
  SecurityLabContent,
  SiteSettings,
  SkillGroup,
} from "@/lib/content/types";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

function mapSite(row: Record<string, unknown>): SiteSettings {
  return {
    name: String(row.name ?? defaultPortfolioContent.site.name),
    shortName: String(row.short_name ?? defaultPortfolioContent.site.shortName),
    title: String(row.title ?? defaultPortfolioContent.site.title),
    email: String(row.email ?? defaultPortfolioContent.site.email),
    linkedin: String(row.linkedin ?? defaultPortfolioContent.site.linkedin),
    github: String(row.github ?? defaultPortfolioContent.site.github),
    availability: String(
      row.availability ?? defaultPortfolioContent.site.availability,
    ),
    portraitSrc: row.portrait_src ? String(row.portrait_src) : null,
    portraitAlt: String(
      row.portrait_alt ?? defaultPortfolioContent.site.portraitAlt,
    ),
    seoTitle: String(row.seo_title ?? defaultPortfolioContent.site.seoTitle),
    seoDescription: String(
      row.seo_description ?? defaultPortfolioContent.site.seoDescription,
    ),
  };
}

function mapHero(row: Record<string, unknown>): HeroContent {
  return {
    eyebrow: String(row.eyebrow ?? defaultPortfolioContent.hero.eyebrow),
    headlineLine1: String(
      row.headline_line1 ?? defaultPortfolioContent.hero.headlineLine1,
    ),
    headlineLine2: String(
      row.headline_line2 ?? defaultPortfolioContent.hero.headlineLine2,
    ),
    description: String(
      row.description ?? defaultPortfolioContent.hero.description,
    ),
    primaryCtaLabel: String(
      row.primary_cta_label ?? defaultPortfolioContent.hero.primaryCtaLabel,
    ),
    primaryCtaHref: String(
      row.primary_cta_href ?? defaultPortfolioContent.hero.primaryCtaHref,
    ),
    secondaryCtaLabel: String(
      row.secondary_cta_label ?? defaultPortfolioContent.hero.secondaryCtaLabel,
    ),
    secondaryCtaHref: String(
      row.secondary_cta_href ?? defaultPortfolioContent.hero.secondaryCtaHref,
    ),
    linkedinLabel: String(
      row.linkedin_label ?? defaultPortfolioContent.hero.linkedinLabel,
    ),
  };
}

function mapAbout(row: Record<string, unknown>): AboutContent {
  return {
    label: String(row.label ?? defaultPortfolioContent.about.label),
    headline: String(row.headline ?? defaultPortfolioContent.about.headline),
    paragraphs: (row.paragraphs as string[]) ?? defaultPortfolioContent.about.paragraphs,
    education:
      (row.education as string[]) ?? defaultPortfolioContent.about.education,
    focus: (row.focus as string[]) ?? defaultPortfolioContent.about.focus,
    career: (row.career as string[]) ?? defaultPortfolioContent.about.career,
  };
}

function mapContact(row: Record<string, unknown>): ContactContent {
  return {
    label: String(row.label ?? defaultPortfolioContent.contact.label),
    headline: String(row.headline ?? defaultPortfolioContent.contact.headline),
    headlineAccent: String(
      row.headline_accent ?? defaultPortfolioContent.contact.headlineAccent,
    ),
    description: String(
      row.description ?? defaultPortfolioContent.contact.description,
    ),
  };
}

function mapExperience(rows: Record<string, unknown>[]): ExperienceItem[] {
  return rows
    .map((row) => ({
      id: String(row.id),
      sortOrder: Number(row.sort_order ?? 0),
      organization: String(row.organization ?? ""),
      role: String(row.role ?? ""),
      date: String(row.date ?? ""),
      project: row.project ? String(row.project) : null,
      description: String(row.description ?? ""),
      skills: (row.skills as string[]) ?? [],
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

function mapProjects(rows: Record<string, unknown>[]): Project[] {
  return rows
    .map((row) => ({
      id: String(row.id),
      sortOrder: Number(row.sort_order ?? 0),
      title: String(row.title ?? ""),
      subtitle: String(row.subtitle ?? ""),
      description: String(row.description ?? ""),
      highlights: (row.highlights as string[]) ?? [],
      technologies: (row.technologies as string[]) ?? [],
      ctaLabel: String(row.cta_label ?? "View Case Study"),
      projectUrl: row.project_url ? String(row.project_url) : null,
      githubUrl: row.github_url ? String(row.github_url) : null,
      visual: (row.visual as Project["visual"]) ?? "none",
      featured: Boolean(row.featured),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

function mapSkillGroups(
  groups: Record<string, unknown>[],
  skills: Record<string, unknown>[],
): SkillGroup[] {
  return groups
    .map((group) => ({
      id: String(group.id),
      sortOrder: Number(group.sort_order ?? 0),
      title: String(group.title ?? ""),
      items: skills
        .filter((skill) => String(skill.group_id) === String(group.id))
        .sort(
          (a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0),
        )
        .map((skill) => String(skill.name ?? "")),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

function mapCertifications(rows: Record<string, unknown>[]): Certification[] {
  return rows
    .map((row) => ({
      id: String(row.id),
      sortOrder: Number(row.sort_order ?? 0),
      title: String(row.title ?? ""),
      provider: String(row.provider ?? ""),
      program: row.program ? String(row.program) : null,
      date: row.cert_date ? String(row.cert_date) : null,
      status: (row.status as Certification["status"]) ?? "completed",
      credentialUrl: row.credential_url ? String(row.credential_url) : null,
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

function mapSecurityLab(
  settings: Record<string, unknown> | null,
  areas: Record<string, unknown>[],
): SecurityLabContent {
  return {
    intro: String(
      settings?.intro ?? defaultPortfolioContent.securityLab.intro,
    ),
    areas: areas
      .map(
        (area): SecurityLabArea => ({
          id: String(area.id),
          sortOrder: Number(area.sort_order ?? 0),
          title: String(area.title ?? ""),
          topics: (area.topics as string[]) ?? [],
        }),
      )
      .sort((a, b) => a.sortOrder - b.sortOrder),
  };
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (!isSupabaseConfigured()) {
    return defaultPortfolioContent;
  }

  try {
    const supabase = await createClient();

    const [
      siteRes,
      heroRes,
      aboutRes,
      contactRes,
      experienceRes,
      projectsRes,
      skillGroupsRes,
      skillsRes,
      certificationsRes,
      securitySettingsRes,
      securityAreasRes,
      focusRes,
      techRes,
    ] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("hero").select("*").eq("id", 1).maybeSingle(),
      supabase.from("about").select("*").eq("id", 1).maybeSingle(),
      supabase.from("contact").select("*").eq("id", 1).maybeSingle(),
      supabase.from("experiences").select("*"),
      supabase.from("projects").select("*"),
      supabase.from("skill_groups").select("*"),
      supabase.from("skills").select("*"),
      supabase.from("certifications").select("*"),
      supabase.from("security_lab_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("security_areas").select("*"),
      supabase.from("focus_items").select("*"),
      supabase.from("tech_stack_items").select("*"),
    ]);

    const firstError =
      siteRes.error ||
      heroRes.error ||
      aboutRes.error ||
      contactRes.error ||
      experienceRes.error ||
      projectsRes.error ||
      skillGroupsRes.error ||
      skillsRes.error ||
      certificationsRes.error ||
      securitySettingsRes.error ||
      securityAreasRes.error ||
      focusRes.error ||
      techRes.error;

    if (firstError || !siteRes.data || !heroRes.data) {
      return defaultPortfolioContent;
    }

    const updatedAt = [
      siteRes.data.updated_at,
      heroRes.data.updated_at,
      aboutRes.data?.updated_at,
    ]
      .filter(Boolean)
      .sort()
      .reverse()[0] as string | undefined;

    return {
      site: mapSite(siteRes.data),
      hero: mapHero(heroRes.data),
      about: aboutRes.data
        ? mapAbout(aboutRes.data)
        : defaultPortfolioContent.about,
      contact: contactRes.data
        ? mapContact(contactRes.data)
        : defaultPortfolioContent.contact,
      experience: experienceRes.data?.length
        ? mapExperience(experienceRes.data)
        : defaultPortfolioContent.experience,
      projects: projectsRes.data?.length
        ? mapProjects(projectsRes.data)
        : defaultPortfolioContent.projects,
      skillGroups:
        skillGroupsRes.data?.length && skillsRes.data
          ? mapSkillGroups(skillGroupsRes.data, skillsRes.data)
          : defaultPortfolioContent.skillGroups,
      certifications: certificationsRes.data?.length
        ? mapCertifications(certificationsRes.data)
        : defaultPortfolioContent.certifications,
      securityLab: mapSecurityLab(
        securitySettingsRes.data,
        securityAreasRes.data ?? [],
      ),
      currentFocus: focusRes.data?.length
        ? focusRes.data
            .sort(
              (a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0),
            )
            .map((item) => String(item.name))
        : defaultPortfolioContent.currentFocus,
      techStack: techRes.data?.length
        ? techRes.data
            .sort(
              (a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0),
            )
            .map((item) => String(item.name))
        : defaultPortfolioContent.techStack,
      updatedAt: updatedAt ?? null,
    };
  } catch {
    return defaultPortfolioContent;
  }
}
