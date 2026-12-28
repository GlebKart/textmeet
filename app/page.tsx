
"use client";

import { useState } from "react";

type Task = {
  task: string;
  responsible: string | null;
  deadline: string | null;
};

type SummaryResult = {
  summary: string;
  tasks: Task[];
  tasksMessage: string;
};

export default function Home() {
  const [meetingText, setMeetingText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummaryResult | null>(null);

  async function handleGenerate() {
    if (!meetingText.trim()) {
      setError("Пожалуйста, введите текст встречи.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(
        "https://textmeet.onrender.com/api/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            meetingText: meetingText,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Не удалось обработать встречу."
        );
      }

      setResult(data);
    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          "Не удалось подключиться к серверу. Проверьте, запущен ли Python-backend."
        );
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Произошла неизвестная ошибка. Попробуйте ещё раз."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMeetingText("");
    setError("");
    setResult(null);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f5f1] text-[#303b34]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#dce6dc] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#e6e5dc] opacity-70 blur-3xl" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-8 py-7">
        <a href="/" className="text-2xl font-semibold tracking-tight">
          TextMeet<span className="text-[#82958a]">.</span>
        </a>

        <nav className="hidden items-center gap-10 text-sm text-[#737b75] md:flex">
          <a href="#home" className="transition hover:text-[#303b34]">
            Главная
          </a>
          <a href="#features" className="transition hover:text-[#303b34]">
            Функции
          </a>
          <a href="#workspace" className="transition hover:text-[#303b34]">
            Рабочее пространство
          </a>
        </nav>

        <div className="rounded-full border border-white/80 bg-white/40 px-4 py-2 text-xs text-[#68766c] backdrop-blur-xl">
          ИИ-АССИСТЕНТ
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative z-10 mx-auto max-w-7xl px-8 pb-20 pt-24"
      >
        <div className="max-w-3xl">
          <p className="mb-8 text-xs font-medium tracking-[0.25em] text-[#82958a]">
            ВАШ ЛИЧНЫЙ ПОМОЩНИК ПО ПРОВЕДЕНИЮ ВСТРЕЧ
          </p>

          <h1 className="text-6xl font-medium leading-[1.1] tracking-tight md:text-8xl">
            Меньше
            <br />
            разговоров.
            <br />
            <span className="font-serif italic text-[#82958a]">
              Больше дел.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#858d86]">
            Превратите затянувшиеся совещания в чёткие резюме,
            значимые решения и конкретные задачи.
          </p>
        </div>
      </section>

      {/* Workspace */}
      <section
        id="workspace"
        className="relative z-10 mx-auto max-w-7xl px-8 pb-24"
      >
        <div className="rounded-3xl border border-white/80 bg-white/40 p-6 shadow-[0_20px_80px_rgba(70,90,75,0.08)] backdrop-blur-2xl md:p-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#82958a]">
                ВАШЕ РАБОЧЕЕ ПРОСТРАНСТВО
              </p>

              <h2 className="mt-3 text-2xl font-medium">
                Стенограмма совещания
              </h2>
            </div>

            <div className="rounded-full border border-white bg-white/50 px-4 py-2 text-xs text-[#82958a]">
              ✦ На основе ИИ
            </div>
          </div>

          {/* Transcript input */}
          <textarea
            value={meetingText}
            onChange={(event) => {
              setMeetingText(event.target.value);
              setError("");
              setResult(null);
            }}
            disabled={loading}
            placeholder="Вставьте сюда стенограмму вашей встречи..."
            className="min-h-[250px] w-full resize-y rounded-2xl border border-white/80 bg-white/40 p-6 text-sm leading-7 text-[#303b34] outline-none backdrop-blur-xl transition placeholder:text-[#a0aaa2] focus:border-[#9aaa9e] focus:bg-white/60 disabled:opacity-60"
          />

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mt-4 rounded-2xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#929b93]">
              {meetingText.length} символов
            </span>

            <div className="flex items-center gap-3">
              <button
                onClick={handleClear}
                disabled={loading}
                className="rounded-full border border-white bg-white/50 px-5 py-3 text-sm text-[#68766c] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Очистить
              </button>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="rounded-full bg-[#82958a] px-8 py-4 text-sm font-medium text-white shadow-lg shadow-[#82958a]/20 transition hover:-translate-y-0.5 hover:bg-[#6e8275] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "✦ Анализируем..."
                  : "✦ Создать резюме →"}
              </button>
            </div>
          </div>

          {/* Loading message */}
          {loading && (
            <div
              className="mt-8 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/40 p-5 text-sm text-[#68766c]"
              role="status"
            >
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#dce6dc] border-t-[#82958a]" />
              Groq анализирует стенограмму. Это может занять несколько секунд...
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="mt-10 space-y-6">
              {/* Summary */}
              <div className="rounded-3xl border border-white/80 bg-white/60 p-7 shadow-sm backdrop-blur-xl">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e5ece5] text-xl text-[#82958a]">
                    ✧
                  </div>

                  <div>
                    <p className="text-xs tracking-[0.15em] text-[#82958a]">
                      ГЛАВНОЕ
                    </p>
                    <h3 className="text-xl font-medium">
                      Краткое резюме
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-8 text-[#59665d]">
                  {result.summary}
                </p>
              </div>

              {/* Tasks */}
              <div className="rounded-3xl border border-white/80 bg-white/60 p-7 shadow-sm backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-[0.15em] text-[#82958a]">
                      СЛЕДУЮЩИЕ ШАГИ
                    </p>
                    <h3 className="mt-1 text-xl font-medium">
                      Список задач
                    </h3>
                  </div>

                  <div className="rounded-full bg-[#e5ece5] px-4 py-2 text-xs text-[#68766c]">
                    {result.tasks.length} задач
                  </div>
                </div>

                {result.tasks.length > 0 ? (
                  <div className="space-y-4">
                    {result.tasks.map((task, index) => (
                      <div
                        key={index}
                        className="rounded-2xl border border-[#e6eae4] bg-white/60 p-5 transition hover:bg-white/90"
                      >
                        <div className="flex gap-4">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e5ece5] text-sm font-medium text-[#82958a]">
                            {index + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="font-medium leading-7">
                              {task.task}
                            </h4>

                            <div className="mt-4 flex flex-wrap gap-3">
                              <div className="rounded-xl bg-[#f0f3ee] px-3 py-2 text-xs text-[#68766c]">
                                <span className="text-[#929b93]">
                                  Ответственный:{" "}
                                </span>
                                {task.responsible || "Не указан"}
                              </div>

                              <div className="rounded-xl bg-[#f0f3ee] px-3 py-2 text-xs text-[#68766c]">
                                <span className="text-[#929b93]">
                                  Срок:{" "}
                                </span>
                                {task.deadline || "Не указан"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#f0f3ee] p-6 text-sm leading-7 text-[#68766c]">
                    {result.tasksMessage ||
                      "По итогам встречи задачи не выявлены."}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-2">
                <p className="text-xs text-[#929b93]">
                  ✦ Результат сформирован с помощью Groq AI
                </p>

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="text-sm text-[#82958a] transition hover:text-[#596b60]"
                >
                  ↻ Повторить анализ
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 mx-auto max-w-7xl px-8 pb-24"
      >
        <div className="mb-10">
          <p className="text-xs tracking-[0.2em] text-[#82958a]">
            ВОЗМОЖНОСТИ TEXTMEET
          </p>

          <h2 className="mt-4 text-3xl font-medium md:text-4xl">
            Всё самое важное.
            <span className="font-serif italic text-[#82958a]">
              {" "}Ничего лишнего.
            </span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-white/80 bg-white/40 p-7 backdrop-blur-xl transition hover:-translate-y-1">
            <div className="mb-6 text-2xl">✧</div>
            <h3 className="text-lg font-medium">Краткое резюме</h3>
            <p className="mt-3 text-sm leading-7 text-[#858d86]">
              Получите понятное изложение самых важных моментов обсуждения.
            </p>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/40 p-7 backdrop-blur-xl transition hover:-translate-y-1">
            <div className="mb-6 text-2xl">↗</div>
            <h3 className="text-lg font-medium">Список задач</h3>
            <p className="mt-3 text-sm leading-7 text-[#858d86]">
              Превратите обсуждения в конкретные задачи и следующие шаги.
            </p>
          </div>

          <div className="rounded-3xl border border-white/80 bg-white/40 p-7 backdrop-blur-xl transition hover:-translate-y-1">
            <div className="mb-6 text-2xl">◷</div>
            <h3 className="text-lg font-medium">
              Ответственные и сроки
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#858d86]">
              Отслеживайте ответственных и сроки, которые действительно обсуждались.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#dfe3dc] px-8 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="font-semibold">
            TextMeet<span className="text-[#82958a]">.</span>
          </p>

          <p className="text-xs text-[#929b93]">
            © 2026 TextMeet. Все права защищены.
          </p>
        </div>
      </footer>
    </main>
  );
}
