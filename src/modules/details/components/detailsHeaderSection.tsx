import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import { Course } from "../../courses/courses.interfaces";
import LiveQuickActions from "../../live/components/liveQuickActions";

function DetailsHeaderSection(course: Course) {
  let currentUser: { id?: string; role?: string } | null = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    currentUser = null;
  }
  const canEditCourse =
    currentUser?.role === "teacher" && currentUser.id === course.teacher_id;
  const categoryLabel =
    course.category === "dev"
      ? "Développement"
      : course.category === "data"
        ? "Data"
        : "Autres";
  const teacherName = course.teacher?.name ?? "Professeur";
  const initials = teacherName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const lessonCount = course.modules.reduce(
    (count, module) => count + module.lessons.length,
    0,
  );
  return (
    <section className="relative overflow-hidden rounded-[25px] bg-gradient-to-br from-[#76243E] via-[#4A1025] to-[#171518] p-7 text-white shadow-xl md:p-11">
            <div className="pointer-events-none absolute -right-20 -top-28 size-[330px] rounded-full border border-white/10"></div>
            <div className="pointer-events-none absolute -right-5 -top-16 size-[230px] rounded-full border border-white/10"></div>
            <div className="pointer-events-none absolute -bottom-32 left-1/3 size-[280px] rounded-full bg-white/[0.04] blur-2xl"></div>

            <div className="relative z-10 max-w-[720px]">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[2px] text-[#E8D5DA]">
                {categoryLabel}
              </span>

              <h1 className="mt-6 max-w-[650px] text-3xl font-black leading-tight tracking-tight ">
                {course.title}
              </h1>

              <p className="mt-5 max-w-[620px] text-sm leading-7 text-[#E8D5DA] md:text-base">
                {course.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-5 text-xs text-[#E8D5DA]">
                  <span className="flex items-center gap-2">
                    <span className="grid size-9 place-items-center rounded-full bg-white/15 font-bold text-white">
                      {initials}
                    </span>
                    <span>
                      Professeur{" "}
                      <strong className="ml-1 text-white">{teacherName}</strong>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AppIcon name="book" className="size-4" />
                    {lessonCount} leçons
                  </span>
                </div>
                {canEditCourse && (
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/teacher/courses?courseId=${encodeURIComponent(course.id)}#edition-cours`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#243746] no-underline shadow-lg transition hover:bg-[#eaf4f1]"
                    >
                      <AppIcon name="pencil" className="size-4" />
                      Modifier mon cours
                    </Link>
                    <LiveQuickActions course={course} />
                  </div>
                )}
              </div>
            </div>
          </section>
  );
}

export default DetailsHeaderSection;