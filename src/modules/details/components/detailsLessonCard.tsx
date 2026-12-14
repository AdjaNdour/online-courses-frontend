import { Link } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import { Lesson } from "../../courses/courses.interfaces";

interface DetailsLessonCardProps {
  lesson: Lesson;
  courseId: string;
  completed: boolean;
}

function DetailsLessonCard({
  lesson,
  courseId,
  completed,
}: DetailsLessonCardProps) {
  return (
    <div className="border-t border-[#f1edef] px-5 py-2 md:px-6">
      <Link
        to={`/course/${encodeURIComponent(courseId)}/lesson/${encodeURIComponent(lesson.id)}`}
        className="flex items-center justify-between gap-3 py-4 text-inherit no-underline transition hover:text-[#76243E]"
      >
        <div className="flex items-center gap-3">
          <span
            className={`grid size-8 place-items-center rounded-full text-xs ${
              completed
                ? "bg-[#10B981]/10 text-[#10B981]"
                : "bg-[#f3eef0] text-[#94898e]"
            }`}
            aria-hidden="true"
          >
            <AppIcon
              name={completed ? "check" : "arrow-right"}
              className="size-4"
            />
          </span>
          <span className="text-xs font-semibold">
            {lesson.title}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-[#a1979b]">
            {completed ? "Terminée" : "Voir la leçon"}
          </span>
        </div>
      </Link>
    </div>
  );
}

export default DetailsLessonCard;
