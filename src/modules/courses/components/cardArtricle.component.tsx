import { useNavigate } from "react-router-dom";
import { Course } from "../courses.interfaces";
import utils from "../../utils.service";
import Button from "../../../components/button";
import CourseProgressCard from "./courseProgressCard";

interface CardArticleProps {
    course: Course;
    progress?: {
        completedLessons: number;
        totalLessons: number;
    };
}

function CardArticle({ course, progress }: CardArticleProps) {
  const nav = useNavigate();

  return (
    <article className="course-card group overflow-hidden rounded-[18px] border border-[#eee8eb] bg-white shadow-[0_10px_30px_-24px_rgba(33,22,27,.45)] transition duration-300 hover:-translate-y-1 hover:border-[#dfc2cb] hover:shadow-xl">
      <div className="relative h-[170px] overflow-hidden bg-gradient-to-br from-[#ead9df] to-[#f6efef]">
        {course.photo && (
          <img
            src={course.photo}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-[#171518]/45 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#76243E] shadow-sm backdrop-blur">
          {course.category}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1.5 text-[9px] font-bold text-white backdrop-blur-sm">
          {utils.formatFR(course.updated_at)}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 text-[9px] text-[#827c80]">
          <span className="font-extrabold uppercase tracking-wide text-[#76243E]">
            {course.teacher?.name ?? "Professeur"}
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <svg
              className="size-3.5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="8.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M12 7v5l3 2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            6 h 20
          </span>
        </div>
        <h3 className="mb-1 mt-2.5 line-clamp-2 min-h-[39px] text-[14px] font-extrabold leading-snug">
          {course.title}
        </h3>
        <p className="line-clamp-2 min-h-9 text-[10px] leading-5 text-[#827c80]">
          {course.description}
        </p>
        {progress && (
          <CourseProgressCard
            completedLessons={progress.completedLessons}
            totalLessons={progress.totalLessons}
            enrolled
            compact
          />
        )}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#f0eded] pt-3">
          {progress ? (
            <span className="text-[9px] text-[#827c80]">
              {progress.completedLessons} / {progress.totalLessons} leçons
            </span>
          ) : (
            <span />
          )}
          <Button
            libelle="Voir les détails"
            event={() => nav(`/course/${course.id}`)}
          />
        </div>
      </div>
    </article>
  );
}

export default CardArticle;
