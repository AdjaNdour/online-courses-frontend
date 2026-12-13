import { FormEvent, useCallback, useEffect, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import AppIcon from "../../../components/appIcon";
import ErrorMessage from "../../../components/errorMessage";
import { useApiError } from "../../../hooks/useApiError";
import { get, patch, post, trash } from "../../api";
import type { Course, CourseDataShow } from "../courses.interfaces";

interface CreatedModule {
  id: string;
  title: string;
  description: string;
  position: number;
  lessons: Array<{ id: string; title: string; content: string | null }>;
}

interface CourseForm {
  title: string;
  description: string;
  photo: string;
  category: "dev" | "data" | "others";
}

const emptyCourse: CourseForm = {
  title: "",
  description: "",
  photo: "",
  category: "dev",
};

function TeacherCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [courseForm, setCourseForm] = useState<CourseForm>(emptyCourse);
  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonContent, setLessonContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const courseIdToEdit = searchParams.get("courseId");
  const { error, handleError, clearError } = useApiError();
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null") as
        | { role?: string }
        | null;
    } catch {
      return null;
    }
  })();

  const loadCourses = useCallback(async () => {
    setLoadingCourses(true);
    try {
      const response = await get<Course[] | CourseDataShow>(
        "courses/myCourses?page=1&per_page=100",
      );
      setCourses(
        Array.isArray(response.data) ? response.data : response.data.courses,
      );
    } catch (loadError) {
      handleError(loadError);
    } finally {
      setLoadingCourses(false);
    }
  }, [handleError]);

  const loadCourseDetails = useCallback(
    async (course: Course) => {
      setSelectedCourse(course);
      clearError();
      try {
        const response = await get<Course>(`courses/${course.id}`);
        setSelectedCourse((current) =>
          current?.id === course.id ? response.data : current,
        );
      } catch (loadError) {
        handleError(loadError);
      }
    },
    [clearError, handleError],
  );

  function selectCourse(course: Course) {
    if (courseIdToEdit) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("courseId");
      setSearchParams(nextParams, { replace: true });
    }
    void loadCourseDetails(course);
  }

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    if (!courseIdToEdit || loadingCourses) return;
    const course = courses.find((item) => item.id === courseIdToEdit);
    if (course && selectedCourse?.id !== course.id) {
      void loadCourseDetails(course);
    }
  }, [
    courseIdToEdit,
    courses,
    loadCourseDetails,
    loadingCourses,
    selectedCourse?.id,
  ]);

  if (user?.role !== "teacher") {
    return <Navigate to="/courses" replace />;
  }

  const publishedCourses = courses.filter(
    (course) => course.status === "PUBLISHED",
  ).length;
  const draftCourses = courses.filter(
    (course) => course.status === "DRAFT",
  ).length;

  async function createCourse(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    clearError();
    try {
      const response = await post<Course>(
        {
          ...courseForm,
          photo: courseForm.photo.trim() || null,
        },
        "courses",
      );
      setSelectedCourse(response.data);
      setCourseForm(emptyCourse);
      await loadCourses();
    } catch (createError) {
      handleError(createError);
    } finally {
      setLoading(false);
    }
  }

  async function addModule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCourse) return;
    setLoading(true);
    clearError();
    try {
      await post<CreatedModule>(
        { title: moduleTitle, description: moduleDescription },
        `courses/${selectedCourse.id}/modules`,
      );
      setModuleTitle("");
      setModuleDescription("");
      await loadCourses();
      const fresh = await get<Course>(`courses/${selectedCourse.id}`);
      setSelectedCourse(fresh.data);
    } catch (moduleError) {
      handleError(moduleError);
    } finally {
      setLoading(false);
    }
  }

  async function addLesson(
    event: FormEvent<HTMLFormElement>,
    module: CreatedModule,
  ) {
    event.preventDefault();
    if (!selectedCourse) return;
    setLoading(true);
    clearError();
    try {
      await post(
        { title: lessonTitle, content: lessonContent || null },
        `courses/modules/${module.id}/lessons`,
      );
      setLessonTitle("");
      setLessonContent("");
      const fresh = await get<Course>(`courses/${selectedCourse.id}`);
      setSelectedCourse(fresh.data);
      await loadCourses();
    } catch (lessonError) {
      handleError(lessonError);
    } finally {
      setLoading(false);
    }
  }

  async function publishCourse() {
    if (!selectedCourse) return;
    setLoading(true);
    clearError();
    try {
      await post({}, `courses/${selectedCourse.id}/publish`);
      const fresh = await get<Course>(`courses/${selectedCourse.id}`);
      setSelectedCourse(fresh.data);
      await loadCourses();
    } catch (publishError) {
      handleError(publishError);
    } finally {
      setLoading(false);
    }
  }

  async function deleteDraft(course: Course) {
    setLoading(true);
    clearError();
    try {
      await trash({}, `courses/${course.id}`);
      if (selectedCourse?.id === course.id) setSelectedCourse(null);
      await loadCourses();
    } catch (deleteError) {
      handleError(deleteError);
    } finally {
      setLoading(false);
    }
  }

  async function updateCourse(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCourse) return;
    setLoading(true);
    clearError();
    try {
      await patch(
        {
          title: selectedCourse.title,
          description: selectedCourse.description ?? "",
          photo: selectedCourse.photo || null,
          category: selectedCourse.category,
        },
        `courses/${selectedCourse.id}`,
      );
      const fresh = await get<Course>(`courses/${selectedCourse.id}`);
      setSelectedCourse(fresh.data);
      await loadCourses();
    } catch (updateError) {
      handleError(updateError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="themed-workspace min-h-screen px-4 py-7 md:px-8">
      <div className="mx-auto max-w-[1320px]">
        <section className="relative mb-7 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#76243E] via-[#4A1025] to-[#171518] p-6 text-white shadow-xl md:p-9">
          <div className="pointer-events-none absolute -right-14 -top-20 size-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 size-64 rounded-full bg-white/[0.05] blur-2xl" />
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Link
                to="/courses"
                className="text-xs font-semibold text-[#f1cbd5] no-underline hover:text-white"
              >
                ← Retour à mes cours
              </Link>
             
              <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                Gérer mes cours
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#E8D5DA]">
                Concevez vos formations, structurez leur programme et suivez
                leur publication depuis un seul espace.
              </p>
            </div>
            <a
              href="#creation-cours"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-extrabold text-[#4A1025] no-underline transition hover:bg-[#FCE8EF]"
            >
              <span className="text-lg leading-none">+</span>
              Nouveau cours
            </a>
          </div>

          <div className="relative z-10 mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Total des cours", value: courses.length },
              { label: "Publiés", value: publishedCourses },
              { label: "Brouillons", value: draftCourses },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-[10px] font-semibold text-white/65">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl font-black">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <ErrorMessage message={error} />

        <div className="grid items-start gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-5">
            <form
              id="creation-cours"
              onSubmit={(event) => void createCourse(event)}
              className="workspace-card scroll-mt-6 rounded-[22px] border p-5 shadow-sm md:p-6"
            >
              <div className="mb-5 flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FCE8EF] text-lg font-bold text-[#76243E]">
                  +
                </span>
                <div>
                  <h2 className="text-sm font-extrabold">Créer un cours</h2>
                  <p className="workspace-muted mt-1 text-[11px] leading-5">
                    Un brouillon vous permet de préparer le contenu avant sa
                    publication.
                  </p>
                </div>
              </div>

              <label className="mb-3 grid gap-1.5 text-xs font-semibold">
                Titre du cours
                <input
                  required
                  minLength={3}
                  maxLength={120}
                  value={courseForm.title}
                  onChange={(event) =>
                    setCourseForm({ ...courseForm, title: event.target.value })
                  }
                  placeholder="Ex. Initiation au design graphique"
                  className="workspace-field rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#D98DA3] focus:ring-2 focus:ring-[#D98DA3]/20"
                />
              </label>
              <label className="mb-3 grid gap-1.5 text-xs font-semibold">
                Description
                <textarea
                  maxLength={1190}
                  rows={3}
                  value={courseForm.description}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      description: event.target.value,
                    })
                  }
                  placeholder="Présentez les objectifs de cette formation..."
                  className="workspace-field resize-y rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#D98DA3] focus:ring-2 focus:ring-[#D98DA3]/20"
                />
              </label>
              <label className="mb-3 grid gap-1.5 text-xs font-semibold">
                Image de couverture
                <input
                  type="url"
                  value={courseForm.photo}
                  onChange={(event) =>
                    setCourseForm({ ...courseForm, photo: event.target.value })
                  }
                  placeholder="https://..."
                  className="workspace-field rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#D98DA3] focus:ring-2 focus:ring-[#D98DA3]/20"
                />
              </label>
              <label className="mb-5 grid gap-1.5 text-xs font-semibold">
                Catégorie
                <select
                  value={courseForm.category}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      category: event.target.value as CourseForm["category"],
                    })
                  }
                  className="workspace-field rounded-xl border px-3.5 py-3 text-sm"
                >
                  <option value="dev">Développement</option>
                  <option value="data">Data</option>
                  <option value="others">Autres</option>
                </select>
              </label>
              <button
                disabled={loading}
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#76243E] px-4 text-xs font-bold text-white transition hover:bg-[#8b2c4b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Création en cours..." : "Créer le brouillon"}
              </button>
            </form>

            <section className="workspace-card rounded-[22px] border p-5 shadow-sm md:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[1.5px] text-[#9b8b91]">
                    Bibliothèque
                  </p>
                  <h2 className="mt-1 text-sm font-extrabold">Mes cours</h2>
                </div>
                <span className="grid size-8 place-items-center rounded-lg bg-[#FCE8EF] text-xs font-extrabold text-[#76243E]">
                  {courses.length}
                </span>
              </div>

              {loadingCourses ? (
                <p className="workspace-soft rounded-xl p-4 text-xs">
                  Chargement de vos cours...
                </p>
              ) : courses.length === 0 ? (
                <p className="workspace-soft rounded-xl p-4 text-xs leading-5">
                  Aucun cours pour le moment. Créez votre premier brouillon
                  juste au-dessus.
                </p>
              ) : (
                <ul className="space-y-2">
                  {courses.map((course) => (
                    <li key={course.id}>
                      <button
                        type="button"
                        onClick={() => selectCourse(course)}
                        aria-pressed={selectedCourse?.id === course.id}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                          selectedCourse?.id === course.id
                            ? "border-[#D98DA3] bg-[#FCE8EF] shadow-sm"
                            : "workspace-soft hover:border-[#D98DA3]/60"
                        }`}
                      >
                        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-[#76243E] to-[#D98DA3] text-sm font-extrabold text-white">
                          {course.photo ? (
                            <img
                              src={course.photo}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            course.title.slice(0, 1).toUpperCase()
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-bold">
                            {course.title}
                          </span>
                          <span className="workspace-muted mt-1 block text-[9px]">
                            {(course.modules ?? []).length} module
                            {(course.modules ?? []).length === 1 ? "" : "s"}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-1 text-[8px] font-extrabold uppercase ${
                            course.status === "PUBLISHED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-[#FCE8EF] text-[#76243E]"
                          }`}
                        >
                          {course.status === "PUBLISHED"
                            ? "Publié"
                            : course.status === "DRAFT"
                              ? "Brouillon"
                              : "Archivé"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>

          <section
            id="edition-cours"
            className="workspace-card min-h-[600px] rounded-[22px] border p-5 shadow-sm md:p-7"
          >
            {!selectedCourse ? (
              <div className="workspace-soft grid min-h-[540px] place-items-center rounded-2xl border border-dashed p-8 text-center">
                <div className="max-w-sm">
                  <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#FCE8EF] text-2xl text-[#76243E]">
                    <AppIcon name="book" className="size-7" />
                  </span>
                  <h2 className="mt-5 text-lg font-black">
                    Votre studio de cours
                  </h2>
                  <p className="workspace-muted mt-2 text-sm leading-6">
                    Sélectionnez une formation dans votre bibliothèque ou
                    créez un nouveau brouillon pour commencer.
                  </p>
                  <a
                    href="#creation-cours"
                    className="mt-5 inline-flex rounded-full bg-[#171518] px-5 py-2.5 text-xs font-bold text-white no-underline transition hover:bg-[#4A1025]"
                  >
                    Créer une formation
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#eee7e9] pb-5">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#76243E] to-[#D98DA3] text-xl font-extrabold text-white">
                      {selectedCourse.photo ? (
                        <img
                          src={selectedCourse.photo}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        selectedCourse.title.slice(0, 1).toUpperCase()
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="rounded-full bg-[#FCE8EF] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-wide text-[#76243E]">
                        {selectedCourse.status === "PUBLISHED"
                          ? "Publié"
                          : "Brouillon"}
                      </span>
                      <h2 className="mt-2 truncate text-lg font-black md:text-xl">
                        {selectedCourse.title}
                      </h2>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCourse.status === "DRAFT" && (
                      <>
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => void publishCourse()}
                          className="rounded-full bg-[#76243E] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#8b2c4b] disabled:opacity-50"
                        >
                          {loading ? "Enregistrement..." : "Publier le cours"}
                        </button>
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => void deleteDraft(selectedCourse)}
                          className="rounded-full border border-red-300 px-4 py-2.5 text-[10px] font-bold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          Supprimer
                        </button>
                      </>
                    )}
                    {selectedCourse.status === "PUBLISHED" && (
                      <Link
                        to={`/course/${selectedCourse.id}`}
                        className="rounded-full border border-[#76243E] px-4 py-2.5 text-[10px] font-bold text-[#76243E] no-underline transition hover:bg-[#FCE8EF]"
                      >
                        Prévisualiser
                      </Link>
                    )}
                  </div>
                </div>

                <div className="mb-6 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Modules",
                      value: (selectedCourse.modules ?? []).length,
                    },
                    {
                      label: "Leçons",
                      value: (selectedCourse.modules ?? []).reduce(
                        (count, module) => count + module.lessons.length,
                        0,
                      ),
                    },
                    {
                      label: "État",
                      value:
                        selectedCourse.status === "PUBLISHED"
                          ? "En ligne"
                          : "En préparation",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="workspace-soft rounded-xl border p-3.5"
                    >
                      <p className="workspace-muted text-[9px] font-semibold uppercase tracking-wide">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-extrabold">{item.value}</p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(event) => void updateCourse(event)}
                  className="workspace-soft mb-6 grid gap-3 rounded-2xl border p-4 md:p-5"
                >
                  <div className="mb-1">
                    <h3 className="text-sm font-extrabold">Informations du cours</h3>
                    <p className="workspace-muted mt-1 text-[10px]">
                      Modifiez le titre, la présentation ou la couverture.
                    </p>
                  </div>
                  <label className="grid gap-1.5 text-xs font-semibold">
                    Titre
                    <input
                      required
                      minLength={3}
                      maxLength={120}
                      value={selectedCourse.title}
                      onChange={(event) =>
                        setSelectedCourse({
                          ...selectedCourse,
                          title: event.target.value,
                        })
                      }
                      className="workspace-field rounded-xl border px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-semibold">
                    Description
                    <textarea
                      maxLength={1190}
                      rows={3}
                      value={selectedCourse.description ?? ""}
                      onChange={(event) =>
                        setSelectedCourse({
                          ...selectedCourse,
                          description: event.target.value,
                        })
                      }
                      className="workspace-field resize-y rounded-xl border px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-xs font-semibold">
                      Image de couverture (URL)
                      <input
                        type="url"
                        value={selectedCourse.photo ?? ""}
                        onChange={(event) =>
                          setSelectedCourse({
                            ...selectedCourse,
                            photo: event.target.value || null,
                          })
                        }
                        placeholder="https://..."
                        className="workspace-field rounded-xl border px-3.5 py-2.5 text-sm"
                      />
                    </label>
                    <label className="grid gap-1.5 text-xs font-semibold">
                      Catégorie
                      <select
                        value={selectedCourse.category}
                        onChange={(event) =>
                          setSelectedCourse({
                            ...selectedCourse,
                            category: event.target.value as CourseForm["category"],
                          })
                        }
                        className="workspace-field rounded-xl border px-3.5 py-2.5 text-sm"
                      >
                        <option value="dev">Développement</option>
                        <option value="data">Data</option>
                        <option value="others">Autres</option>
                      </select>
                    </label>
                  </div>
                  <button
                    disabled={loading}
                    type="submit"
                    className="justify-self-start rounded-full border border-[#76243E] px-4 py-2.5 text-[10px] font-bold text-[#76243E] transition hover:bg-[#FCE8EF] disabled:opacity-50"
                  >
                    Enregistrer les modifications
                  </button>
                </form>

                {selectedCourse.status === "DRAFT" && (
                  <form
                    onSubmit={(event) => void addModule(event)}
                    className="mb-6 rounded-2xl border border-dashed border-[#D98DA3] p-4 md:p-5"
                  >
                    <div className="mb-4">
                      <h3 className="text-sm font-extrabold">Construire le programme</h3>
                      <p className="workspace-muted mt-1 text-[10px]">
                        Commencez par ajouter un module à cette formation.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        required
                        minLength={2}
                        maxLength={120}
                        placeholder="Titre du module"
                        value={moduleTitle}
                        onChange={(event) => setModuleTitle(event.target.value)}
                        className="workspace-field rounded-xl border px-3 py-2.5 text-sm"
                      />
                      <input
                        required
                        maxLength={1190}
                        placeholder="Description du module"
                        value={moduleDescription}
                        onChange={(event) =>
                          setModuleDescription(event.target.value)
                        }
                        className="workspace-field rounded-xl border px-3 py-2.5 text-sm"
                      />
                    </div>
                    <button
                      disabled={loading}
                      type="submit"
                      className="mt-3 rounded-full bg-[#171518] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#4A1025] disabled:opacity-50"
                    >
                      Ajouter un module
                    </button>
                  </form>
                )}

                <div className="space-y-4">
                  {(selectedCourse.modules ?? []).map((module) => (
                    <article
                      key={module.id}
                      className="workspace-soft rounded-2xl border p-4 md:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#76243E] text-xs font-extrabold text-white">
                          {module.position}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-extrabold">
                            {module.title}
                          </h3>
                          <p className="workspace-muted mt-1 text-xs leading-5">
                            {module.description}
                          </p>
                        </div>
                        <span className="workspace-muted text-[10px]">
                          {module.lessons.length} leçon
                          {module.lessons.length === 1 ? "" : "s"}
                        </span>
                      </div>
                      <ul className="my-4 space-y-2 pl-3 sm:pl-12">
                        {module.lessons.map((lesson, index) => (
                          <li
                            key={lesson.id}
                            className="workspace-card flex items-center gap-3 rounded-xl border px-3 py-2.5 text-xs"
                          >
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#FCE8EF] text-[9px] font-bold text-[#76243E]">
                              {index + 1}
                            </span>
                            <span className="font-semibold">{lesson.title}</span>
                          </li>
                        ))}
                      </ul>
                      {selectedCourse.status === "DRAFT" && (
                        <form
                          onSubmit={(event) => void addLesson(event, module)}
                          className="grid gap-2 border-t border-[#eee7e9] pt-4 sm:grid-cols-[1fr_1.3fr_auto]"
                        >
                          <input
                            required
                            minLength={2}
                            maxLength={200}
                            placeholder="Titre de la leçon"
                            value={lessonTitle}
                            onChange={(event) =>
                              setLessonTitle(event.target.value)
                            }
                            className="workspace-field rounded-xl border px-3 py-2.5 text-xs"
                          />
                          <input
                            placeholder="Contenu (facultatif)"
                            value={lessonContent}
                            onChange={(event) =>
                              setLessonContent(event.target.value)
                            }
                            className="workspace-field rounded-xl border px-3 py-2.5 text-xs"
                          />
                          <button
                            disabled={loading}
                            type="submit"
                            className="rounded-full border border-[#76243E] px-3 py-2.5 text-[10px] font-bold text-[#76243E] transition hover:bg-[#FCE8EF] disabled:opacity-50"
                          >
                            Ajouter
                          </button>
                        </form>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default TeacherCourses;
