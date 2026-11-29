import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  Languages,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";
import type { TranslationType } from "../translations";

type QuestionField = "name" | "email" | "phone" | "question";
type FieldErrorCode = keyof TranslationType["questions"]["validation"];
type FieldErrors = Partial<Record<QuestionField, FieldErrorCode>>;
type FormStatus = "idle" | "submitting" | "success" | "error";

type FormValues = Record<QuestionField, string>;

const FIELDS: QuestionField[] = ["name", "email", "phone", "question"];
const POINT_ICONS = [MessageCircle, ShieldCheck, Languages] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{7,30}$/;

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  question: "",
};

function validateField(field: QuestionField, value: string): FieldErrorCode | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
      if (!trimmed) return "nameRequired";
      if (trimmed.length < 2) return "nameShort";
      return undefined;
    case "email":
      if (!trimmed) return "emailRequired";
      if (!EMAIL_PATTERN.test(trimmed)) return "emailInvalid";
      return undefined;
    case "phone": {
      if (!trimmed) return "phoneRequired";
      const digits = trimmed.replace(/\D/g, "");
      if (!PHONE_PATTERN.test(trimmed) || digits.length < 7 || digits.length > 15) {
        return "phoneInvalid";
      }
      return undefined;
    }
    case "question":
      if (!trimmed) return "questionRequired";
      if (trimmed.length < 10) return "questionShort";
      return undefined;
    default:
      return undefined;
  }
}

function validateAll(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of FIELDS) {
    const code = validateField(field, values[field]);
    if (code) errors[field] = code;
  }
  return errors;
}

function inputClass(invalid: boolean) {
  return [
    "w-full rounded-xl border bg-white px-4 py-3.5 text-base text-slate-900 shadow-sm outline-none transition",
    "placeholder:text-slate-400",
    "disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500",
    invalid
      ? "border-red-600 focus:border-red-600 focus:ring-4 focus:ring-red-600/15"
      : "border-slate-300 hover:border-slate-400 focus:border-tufix-purple focus:ring-4 focus:ring-tufix-purple/15",
  ].join(" ");
}

export default function Questions() {
  const { t } = useLanguage();
  const idPrefix = useId();
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [botField, setBotField] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const fieldIds: Record<QuestionField, string> = {
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    phone: `${idPrefix}-phone`,
    question: `${idPrefix}-question`,
  };

  const hasFieldErrors = Object.keys(errors).length > 0;

  useEffect(() => {
    if (status !== "success" && status !== "error") return;
    feedbackRef.current?.focus();
    feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  const updateField = (field: QuestionField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      const code = validateField(field, value);
      if (code) next[field] = code;
      else delete next[field];
      return next;
    });
    if (status === "success" || status === "error") setStatus("idle");
  };

  const touchField = (field: QuestionField, value: string) => {
    setErrors((current) => {
      const next = { ...current };
      const code = validateField(field, value);
      if (code) next[field] = code;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      const firstInvalid = FIELDS.find((field) => nextErrors[field]);
      if (firstInvalid) {
        requestAnimationFrame(() => {
          document.getElementById(fieldIds[firstInvalid])?.focus();
        });
      }
      return;
    }

    setStatus("submitting");

    const encoded = new URLSearchParams({
      "form-name": "questions",
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      question: values.question.trim(),
      "bot-field": botField,
    }).toString();

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded,
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setValues(EMPTY_VALUES);
      setBotField("");
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="questions" aria-labelledby="questions-heading" className="relative scroll-mt-28 overflow-hidden bg-slate-50 py-32">
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-tufix-purple/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-tufix-pink/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-24 left-0 h-48 w-48 rounded-full bg-tufix-orange/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold tracking-widest text-tufix-purple">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {t.questions.tag}
            </div>

            <h2
              id="questions-heading"
              className="mb-8 font-display text-4xl leading-[1.1] font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
            >
              {t.questions.title.split("{highlight}")[0]}
              <span className="tufix-text-gradient">{t.questions.highlight}</span>
            </h2>

            <p className="max-w-xl text-xl leading-relaxed text-slate-500">{t.questions.subtitle}</p>

            <ul className="mt-12 space-y-6">
              {t.questions.points.map((point, index) => {
                const Icon = POINT_ICONS[index] ?? MessageCircle;
                const accent =
                  index === 0 ? "text-tufix-orange" : index === 1 ? "text-tufix-pink" : "text-tufix-purple";
                return (
                  <li key={point} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                      <Icon className={`h-5 w-5 ${accent}`} aria-hidden="true" />
                    </div>
                    <p className="font-medium text-slate-700">{point}</p>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-tufix-purple/10 blur-2xl" />
            <form
              name="questions"
              method="POST"
              action="/"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              noValidate
              onSubmit={handleSubmit}
              aria-busy={status === "submitting"}
              className="relative rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_-32px_rgba(124,58,237,0.35)] sm:p-8 md:p-10"
            >
              <div className="tufix-gradient absolute inset-x-10 top-0 h-1 rounded-b-full" />
              <input type="hidden" name="form-name" value="questions" />
              <p className="sr-only" aria-hidden="true">
                <label>
                  Don’t fill this out if you’re human:{" "}
                  <input
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(event) => setBotField(event.target.value)}
                  />
                </label>
              </p>

              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    key="success"
                    ref={feedbackRef}
                    tabIndex={-1}
                    role="status"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-950 outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <p className="text-sm leading-relaxed font-medium">{t.questions.success}</p>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    key="error"
                    ref={feedbackRef}
                    tabIndex={-1}
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mb-6 flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-red-950 outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                    <p className="text-sm leading-relaxed font-medium">{t.questions.error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {hasFieldErrors && (
                <div role="alert" className="mb-6 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-950">
                  {t.questions.formInvalid}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id={fieldIds.name}
                  name="name"
                  label={t.questions.nameLabel}
                  value={values.name}
                  placeholder={t.questions.namePlaceholder}
                  error={errors.name ? t.questions.validation[errors.name] : undefined}
                  autoComplete="name"
                  maxLength={100}
                  disabled={status === "submitting"}
                  onChange={(value) => updateField("name", value)}
                  onBlur={(value) => touchField("name", value)}
                />
                <Field
                  id={fieldIds.email}
                  name="email"
                  type="email"
                  label={t.questions.emailLabel}
                  value={values.email}
                  placeholder={t.questions.emailPlaceholder}
                  error={errors.email ? t.questions.validation[errors.email] : undefined}
                  autoComplete="email"
                  inputMode="email"
                  maxLength={254}
                  disabled={status === "submitting"}
                  onChange={(value) => updateField("email", value)}
                  onBlur={(value) => touchField("email", value)}
                />
                <div className="sm:col-span-2">
                  <Field
                    id={fieldIds.phone}
                    name="phone"
                    type="tel"
                    label={t.questions.phoneLabel}
                    value={values.phone}
                    placeholder={t.questions.phonePlaceholder}
                    error={errors.phone ? t.questions.validation[errors.phone] : undefined}
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={30}
                    disabled={status === "submitting"}
                    onChange={(value) => updateField("phone", value)}
                    onBlur={(value) => touchField("phone", value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Field
                    id={fieldIds.question}
                    name="question"
                    label={t.questions.questionLabel}
                    value={values.question}
                    placeholder={t.questions.questionPlaceholder}
                    error={errors.question ? t.questions.validation[errors.question] : undefined}
                    maxLength={2000}
                    multiline
                    disabled={status === "submitting"}
                    onChange={(value) => updateField("question", value)}
                    onBlur={(value) => touchField("question", value)}
                  />
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500">{t.questions.requiredNote}</p>

              <div className="tufix-gradient mt-6 rounded-[0.95rem] p-[2px] shadow-lg shadow-tufix-purple/20">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-base font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tufix-purple/40 focus-visible:ring-offset-2 disabled:cursor-wait disabled:bg-slate-900"
                >
                  {status === "submitting" ? (
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-5 w-5" aria-hidden="true" />
                  )}
                  {status === "submitting" ? t.questions.submitting : t.questions.submit}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  name,
  label,
  value,
  placeholder,
  error,
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
  multiline = false,
  disabled,
  onChange,
  onBlur,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: "email" | "tel";
  maxLength?: number;
  multiline?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : undefined;
  const shared = {
    id,
    name,
    required: true,
    value,
    placeholder,
    disabled,
    maxLength,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": describedBy,
    className: inputClass(Boolean(error)),
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
    onBlur: (event: { target: { value: string } }) => onBlur(event.target.value),
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-900">
        {label}
        <span className="ml-1 text-tufix-pink" aria-hidden="true">
          *
        </span>
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} className={`${shared.className} min-h-36 resize-y`} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} inputMode={inputMode} autoCapitalize={type === "email" ? "off" : undefined} />
      )}
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
