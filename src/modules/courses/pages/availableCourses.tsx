import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AppIcon, { type AppIconName } from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import BrandLogo from "../../../components/brandLogo";
import { useApiError } from "../../../hooks/useApiError";
import PageFooter from "../../../components/pageFooter";
import { get } from "../../api";
import { Course, CourseDataShow } from "../courses.interfaces";

const coursesPerPage = 6;

const quickFilters = [
  {
    value: "all",
    label: "Tous les cours",
    description: "Tout le catalogue",
    icon: "sparkles",
  },
  {
    value: "dev",
    label: "Développement",
    description: "Web et programmation",
    icon: "code",
  },
  {
    value: "data",
    label: "Data",
    description: "Données et SQL",
    icon: "target",
  },
  {
    value: "others",
    label: "Autres",
    description: "D'autres domaines",
    icon: "arrow-up-right",
  },
] as const satisfies ReadonlyArray<{
  value: string;
  label: string;
  description: string;
  icon: AppIconName;
}>;

type FilterValue = (typeof quickFilters)[number]["value"];
type PaginationItem = number | "ellipsis";

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

function getPaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
}

function AvailableCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useApiError();

  const queryCategory = searchParams.get("category") ?? "all";
  const activeCategory = quickFilters.some(
    (filter) => filter.value === queryCategory,
  )
    ? queryCategory
    : "all";

  useEffect(() => {
    let active = true;

    async function loadCourses() {
      try {
        setLoading(true);
        clearError();

        const firstPage = await get<CourseDataShow>("courses?page=1");
        const remainingPageCount = Math.max(
          firstPage.data.pagination.total_page - 1,
          0,
        );
        const remainingPages = await Promise.all(
          Array.from({ length: remainingPageCount }, (_, index) =>
            get<CourseDataShow>(`courses?page=${index + 2}`),
          ),
        );

        if (active) {
          setCourses(
            [firstPage, ...remainingPages].flatMap(
              (response) => response.data.courses,
            ),
          );
        }
      } catch (error) {
        if (active) {
          handleError(error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCourses();

    return () => {
      active = false;
    };
  }, [clearError, handleError]);

  const filteredCourses = useMemo(() => {
    const searchTerms = normalizeText(searchQuery)
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "all" ||
        normalizeText(course.category) === activeCategory;
      const searchableText = normalizeText(
        [
          course.title,
          course.description ?? "",
          course.category,
          course.teacher?.name ?? "",
        ].join(" "),
      );
      const matchesSearch = searchTerms.every((term) =>
        searchableText.includes(term),
      );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, courses, searchQuery]);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const currentPage = Math.min(page, Math.max(totalPages, 1));
  const firstCourseIndex = (currentPage - 1) * coursesPerPage;
  const visibleCourses = filteredCourses.slice(
    firstCourseIndex,
    firstCourseIndex + coursesPerPage,
  );
  const paginationItems = getPaginationItems(currentPage, totalPages);

  function selectCategory(category: FilterValue) {
    setPage(1);

    const nextParams = new URLSearchParams(searchParams);
    if (category === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }
    setSearchParams(nextParams, { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171518]">
      <main className="w-full flex-1 px-4 py-8 sm:px-7 sm:py-10 lg:px-10 2xl:px-12">
      <div className="mx-auto w-full max-w-[1320px]">
       { !localStorage.getItem("access_token") ?( <nav className="mb-9 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-inherit no-underline"
          >
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#e9dfe3] bg-white px-4 py-2.5 text-xs font-bold text-[#76243E] no-underline transition hover:border-[#D98DA3] hover:bg-[#FCE8EF]"
            >
              <AppIcon name="arrow-right" className="size-3.5 rotate-180" />
              Retour à l’accueil
            </Link>
            <Link
              to="/login"
              className="rounded-[10px] border border-[#e9dfe3] bg-white px-4 py-2.5 text-xs font-bold text-white no-underline transition hover:border-[#D98DA3]"
            >
              Se connecter
            </Link>
          </div>
        </nav>) : ("")}

        <section className="relative my-7 flex min-h-[235px] items-center justify-between gap-7 overflow-hidden rounded-[20px] border border-[#30272c] bg-[#1d191c] px-[38px] py-[34px] text-white shadow-xl shadow-black/10 max-sm:my-5 max-sm:min-h-0 max-sm:px-[21px] max-sm:py-[25px]">
          <div className="relative z-[1] max-w-[570px]">
            <p className="mb-3 flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[2px] text-[#e4a5b7]">
              <span className="h-px w-[18px] bg-[#D98DA3]" />
              Votre apprentissage, votre réussite
            </p>

            <h1 className="font-serif text-[clamp(27px,3.2vw,37px)] font-medium leading-tight tracking-[-.8px] max-sm:text-[27px]">
              Développez vos compétences,
              <br />
              <span className="text-[#d98da3]">un cours à la fois.</span>
            </h1>

            <p className="mb-5 mt-3 max-w-[470px] text-xs leading-relaxed text-[#b5adb2] max-sm:max-w-[350px] max-sm:text-[11px]">
              Apprenez à votre rythme, découvrez de nouvelles disciplines et
              transformez vos ambitions en véritables compétences.
            </p>

          </div>

          <div
            className="relative z-[1] mr-5 grid size-[170px] shrink-0 place-items-center max-md:mr-0 max-md:size-[135px] max-sm:absolute max-sm:-bottom-5 max-sm:-right-5 max-sm:size-[110px] max-sm:opacity-25"
            aria-hidden="true"
          >
            <div className="absolute size-36 rounded-full border border-[#ecb4c5]/20 shadow-[0_0_0_15px_rgba(236,180,197,0.03),0_0_0_31px_rgba(236,180,197,0.03)] max-md:size-28 max-sm:size-[95px]" />

            <div className="relative flex h-[115px] w-[90px] -rotate-6 flex-col items-center justify-center rounded-xl border border-[#E8A6B7]/50 bg-gradient-to-br from-[#76243E] to-[#4A1025] shadow-[12px_15px_30px_rgba(0,0,0,0.4)] max-md:h-[95px] max-md:w-[75px]">
              <svg
                className="mb-3 size-9 text-[#f5dce3]"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 10.5v5c3.5 2.5 7.5 2.5 11 0v-5M21 9v6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-[8px] font-extrabold uppercase tracking-[2px] text-[#f5dce3]">
                Online Courses
              </span>
              <span className="mt-1 text-[7px] text-[#e4a5b7]">
                Apprendre · Progresser
              </span>
            </div>

            <div className="absolute -right-3 top-5 grid size-9 place-items-center rounded-full border border-[#d98da3]/30 bg-[#302027] text-[#e4a5b7] shadow-lg">
              <svg className="size-4" viewBox="0 0 24 24" fill="none">
                <path
                  d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </section>

        <section className="mb-8 mt-10">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[1.8px] text-[#76243E]">
                Votre prochain apprentissage commence ici
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold sm:text-[30px]">
                Explorez le catalogue
              </h2>
            </div>

            <label className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#eee5e6] bg-white px-4 shadow-[0_8px_25px_-23px_rgba(74,16,37,.55)] transition focus-within:border-[#D98DA3] focus-within:shadow-[0_8px_25px_-18px_rgba(118,36,62,.25)] lg:max-w-[440px]">
              <svg
                className="size-4 shrink-0 text-[#9b858d]"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <span className="sr-only">Rechercher un cours</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setPage(1);
                }}
                placeholder="Rechercher un cours ou un formateur..."
                className="min-w-0 flex-1 border-0 bg-transparent text-xs text-[#33282d] outline-none placeholder:text-[#a39a9e]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Effacer la recherche"
                  onClick={() => {
                    setSearchQuery("");
                    setPage(1);
                  }}
                  className="grid size-7 shrink-0 place-items-center rounded-full text-[#827c80] transition hover:bg-[#FCE8EF] hover:text-[#76243E]"
                >
                  <svg
                    className="size-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m6 6 12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {quickFilters.map((filter) => {
              const isActive = activeCategory === filter.value;
              const count =
                filter.value === "all"
                  ? courses.length
                  : courses.filter(
                      (course) =>
                        normalizeText(course.category) === filter.value,
                    ).length;

              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(filter.value)}
                  className={`group flex min-h-[68px] items-center gap-2.5 rounded-xl border px-3 text-left transition sm:gap-3 sm:px-4 ${
                    isActive
                      ? "border-[#76243E] bg-[#FCE8EF] shadow-[0_8px_25px_-20px_rgba(118,36,62,.5)]"
                      : "border-[#eee5e6] bg-white hover:border-[#D98DA3]/60 hover:bg-[#fffafb]"
                  }`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-[10px] text-[10px] font-extrabold transition sm:size-10 ${
                      isActive
                        ? "bg-[#76243E] text-white"
                        : "bg-[#FCE8EF] text-[#76243E] group-hover:bg-[#76243E] group-hover:text-white"
                    }`}
                  >
                    <AppIcon name={filter.icon} className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[10px] font-extrabold text-[#33282d] sm:text-[11px]">
                      {filter.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[9px] text-[#827c80]">
                      {filter.description}
                    </span>
                  </span>
                  <span className="text-[9px] font-bold text-[#9b858d]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#655d61]" aria-live="polite">
            {filteredCourses.length}{" "}
            {filteredCourses.length === 1 ? "cours trouvé" : "cours trouvés"}
          </p>
          {searchQuery && (
            <p className="text-[10px] text-[#827c80]">
              Résultats pour « {searchQuery} »
            </p>
          )}
        </div>

        {loading ? (
          <p className="rounded-xl border border-[#eee8eb] bg-white px-5 py-8 text-center text-sm text-[#827c80]">
            Chargement des cours...
          </p>
        ) : error ? (
          <ErrorMessage message={`Impossible de charger les cours : ${error}`} />
        ) : filteredCourses.length === 0 ? (
          <div className="rounded-xl border border-[#eee8eb] bg-white px-5 py-10 text-center">
            <p className="text-sm font-bold text-[#33282d]">
              Aucun cours ne correspond à votre recherche.
            </p>
            <p className="mt-1 text-xs text-[#827c80]">
              Essayez un autre terme ou affichez toutes les formations.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                selectCategory("all");
              }}
              className="mt-4 rounded-[9px] bg-[#76243E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#4A1025]"
            >
              Effacer les filtres
            </button>
          </div>
        ) : (
          <>
            <section
              aria-label="Liste des cours disponibles"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
            >
              {visibleCourses.map((course) => {
                const hasModules = Array.isArray(course.modules);
                const lessonCount = (course.modules ?? []).reduce(
                  (count, module) => count + module.lessons.length,
                  0,
                );

                return (
                  <article
                    key={course.id}
                    className="group overflow-hidden rounded-[20px] border border-[#eee8eb] bg-white shadow-[0_10px_30px_-24px_rgba(33,22,27,.45)] transition duration-300 hover:-translate-y-1 hover:border-[#dfc2cb] hover:shadow-xl"
                  >
                    <div className="relative h-[185px] overflow-hidden bg-gradient-to-br from-[#ead9df] to-[#f6efef]">
                      {course.photo && (
                        <img
                          src={course.photo}
                          alt=""
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute inset-0 bg-gradient-to-t from-[#171518]/30 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-[#FFF8FA]/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-[#76243E] shadow-sm backdrop-blur">
                        {course.category}
                      </span>
                      <span className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-white/60 bg-[#171518]/35 text-white backdrop-blur-sm">
                        <svg
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 17 17 7M8 7h9v9"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-[.8px] text-[#76243E]">
                        {course.teacher?.name ?? "Formation"}
                      </p>
                      <h3 className="mt-2 line-clamp-2 min-h-[44px] text-base font-extrabold leading-snug">
                        {course.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#827c80]">
                        {course.description ??
                          "Découvrez le programme de cette formation."}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-[#f0eded] pt-4">
                        <span className="text-[10px] font-medium text-[#655d61]">
                          {hasModules
                            ? `${lessonCount} ${lessonCount === 1 ? "leçon" : "leçons"}`
                            : "Programme à découvrir"}
                        </span>
                        <Link
                          to={`/course/${course.id}`}
                          className="inline-flex items-center gap-2 rounded-[9px] bg-[#76243E] px-3.5 py-2.5 text-[10px] font-bold text-white no-underline transition hover:bg-[#4A1025]"
                        >
                          Découvrir
                          <svg
                            className="size-3.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M5 12h14m-6-6 6 6-6 6"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            {totalPages > 1 && (
              <div className="mt-8 flex flex-col gap-4 border-t border-[#f0eded] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] font-medium text-[#655d61]">
                  Affichage{" "}
                  <strong className="text-[#33282d]">
                    {firstCourseIndex + 1}–
                    {Math.min(firstCourseIndex + coursesPerPage, filteredCourses.length)}
                  </strong>{" "}
                  sur <strong className="text-[#33282d]">{filteredCourses.length}</strong>{" "}
                  cours
                </p>

                <nav
                  aria-label="Pagination des cours"
                  className="flex items-center justify-center gap-1.5"
                >
                  <button
                    type="button"
                    aria-label="Page précédente"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                    className="grid size-9 place-items-center rounded-[9px] border border-[#e9dfe3] bg-white text-[#76243E] transition hover:border-[#D98DA3] hover:bg-[#fffafb] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m14.5 5-7 7 7 7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {paginationItems.map((item, index) =>
                    item === "ellipsis" ? (
                      <span
                        key={`ellipsis-${index}`}
                        className="grid size-8 place-items-center text-xs text-[#9b858d]"
                        aria-hidden="true"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        aria-label={`Page ${item}`}
                        aria-current={currentPage === item ? "page" : undefined}
                        onClick={() => setPage(item)}
                        className={`grid size-9 place-items-center rounded-[9px] border text-xs font-bold transition ${
                          currentPage === item
                            ? "border-[#76243E] bg-[#76243E] text-white"
                            : "border-[#e9dfe3] bg-white text-[#655d61] hover:border-[#D98DA3] hover:bg-[#fffafb]"
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    aria-label="Page suivante"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className="grid size-9 place-items-center rounded-[9px] border border-[#e9dfe3] bg-white text-[#76243E] transition hover:border-[#D98DA3] hover:bg-[#fffafb] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m9.5 5 7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
      </main>
      <PageFooter />
    </div>
  );
}

export default AvailableCourses;
