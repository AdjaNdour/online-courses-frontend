import { Module } from "../../courses/courses.interfaces";
import DetailsLessonCard from "./detailsLessonCard";

interface DetailsModuleCardProps {
  module: Module;
  courseId: string;
  completedLessons: Set<string>;
}

function DetailsModuleCard({
  module,
  courseId,
  completedLessons,
}: DetailsModuleCardProps) {
  return (
    <details
      open
      className="overflow-hidden rounded-[18px] border border-[#eee7e9] bg-white shadow-sm"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6">
        <div className="flex items-center gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FCE8EF] text-sm font-black text-[#76243E]">
              {module.position}
          </span>
          <div>
            <h3 className="text-sm font-extrabold md:text-base">
              {module.title}
            </h3>
            <p className="mt-1 text-xs text-[#94898e]"> {module.lessons.length} leçons </p>
          </div>
        </div>
        <span className="text-xl text-[#76243E]">⌄</span>
      </summary>

      {module.lessons.map((lesson) => (
        <DetailsLessonCard
          key={lesson.id}
          lesson={lesson}
          courseId={courseId}
          completed={completedLessons.has(lesson.id)}
        />
      ))}
    </details>
  );
}

export default DetailsModuleCard;
