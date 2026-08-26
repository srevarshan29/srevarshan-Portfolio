"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminUser } from "@/lib/auth/admin";
import type {
  AboutContent,
  Certification,
  ContactContent,
  ExperienceItem,
  HeroContent,
  Project,
  SecurityLabArea,
  SiteSettings,
  SkillGroup,
} from "@/lib/content/types";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type ActionResult = { ok: true } | { ok: false; error: string };

async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase is not configured. Add your new portfolio project keys to .env.local.");
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!isAdminUser(user)) {
    throw new Error("You are not authorized to edit this portfolio.");
  }
  return supabase;
}

function revalidatePortfolio() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function loginAction(
  email: string,
  password: string,
): Promise<ActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error:
        "Portfolio database is not connected yet. Follow ADMIN.md to create a new Supabase project.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { ok: false, error: "Incorrect email or password." };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isAdminUser(user)) {
    await supabase.auth.signOut();
    return { ok: false, error: "This account is not allowed to edit the portfolio." };
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveHeroAction(hero: HeroContent): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase
      .from("hero")
      .upsert({
        id: 1,
        eyebrow: hero.eyebrow,
        headline_line1: hero.headlineLine1,
        headline_line2: hero.headlineLine2,
        description: hero.description,
        primary_cta_label: hero.primaryCtaLabel,
        primary_cta_href: hero.primaryCtaHref,
        secondary_cta_label: hero.secondaryCtaLabel,
        secondary_cta_href: hero.secondaryCtaHref,
        linkedin_label: hero.linkedinLabel,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function saveAboutAction(about: AboutContent): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("about").upsert({
      id: 1,
      label: about.label,
      headline: about.headline,
      paragraphs: about.paragraphs,
      education: about.education,
      focus: about.focus,
      career: about.career,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function saveContactAction(contact: ContactContent): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("contact").upsert({
      id: 1,
      label: contact.label,
      headline: contact.headline,
      headline_accent: contact.headlineAccent,
      description: contact.description,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function saveSiteSettingsAction(
  site: SiteSettings,
): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("site_settings").upsert({
      id: 1,
      name: site.name,
      short_name: site.shortName,
      title: site.title,
      email: site.email,
      linkedin: site.linkedin,
      github: site.github,
      availability: site.availability,
      portrait_src: site.portraitSrc,
      portrait_alt: site.portraitAlt,
      seo_title: site.seoTitle,
      seo_description: site.seoDescription,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function saveExperienceAction(
  item: ExperienceItem,
): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("experiences").upsert({
      id: item.id,
      sort_order: item.sortOrder,
      organization: item.organization,
      role: item.role,
      date: item.date,
      project: item.project,
      description: item.description,
      skills: item.skills,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Delete failed." };
  }
}

export async function saveProjectAction(project: Project): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("projects").upsert({
      id: project.id,
      sort_order: project.sortOrder,
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
      highlights: project.highlights,
      technologies: project.technologies,
      cta_label: project.ctaLabel,
      project_url: project.projectUrl,
      github_url: project.githubUrl,
      visual: project.visual,
      featured: project.featured,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Delete failed." };
  }
}

export async function saveCertificationAction(
  cert: Certification,
): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("certifications").upsert({
      id: cert.id,
      sort_order: cert.sortOrder,
      title: cert.title,
      provider: cert.provider,
      program: cert.program,
      cert_date: cert.date,
      status: cert.status,
      credential_url: cert.credentialUrl,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function deleteCertificationAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("certifications").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Delete failed." };
  }
}

export async function saveSecurityLabAction(
  intro: string,
  areas: SecurityLabArea[],
): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const settings = await supabase.from("security_lab_settings").upsert({
      id: 1,
      intro,
      updated_at: new Date().toISOString(),
    });

    if (settings.error) return { ok: false, error: settings.error.message };

    for (const area of areas) {
      const { error } = await supabase.from("security_areas").upsert({
        id: area.id,
        sort_order: area.sortOrder,
        title: area.title,
        topics: area.topics,
        updated_at: new Date().toISOString(),
      });
      if (error) return { ok: false, error: error.message };
    }

    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function deleteSecurityAreaAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("security_areas").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Delete failed." };
  }
}

export async function saveFocusItemsAction(items: string[]): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    await supabase.from("focus_items").delete().neq("id", "00000000-0000-0000-0000-000000000000");

    const rows = items.map((name, index) => ({
      sort_order: index + 1,
      name,
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase.from("focus_items").insert(rows);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function saveSkillGroupsAction(
  groups: SkillGroup[],
): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();

    for (const group of groups) {
      const { error: groupError } = await supabase.from("skill_groups").upsert({
        id: group.id,
        sort_order: group.sortOrder,
        title: group.title,
        updated_at: new Date().toISOString(),
      });
      if (groupError) return { ok: false, error: groupError.message };

      await supabase.from("skills").delete().eq("group_id", group.id);

      if (group.items.length > 0) {
        const { error: skillsError } = await supabase.from("skills").insert(
          group.items.map((name, index) => ({
            group_id: group.id,
            sort_order: index + 1,
            name,
            updated_at: new Date().toISOString(),
          })),
        );
        if (skillsError) return { ok: false, error: skillsError.message };
      }
    }

    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Save failed." };
  }
}

export async function deleteSkillGroupAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("skill_groups").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePortfolio();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Delete failed." };
  }
}
