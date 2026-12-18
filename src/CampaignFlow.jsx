import { useState } from "react";
import "./CampaignFlow.css";

/* ------------------------------------------------------------------ */
/* Icons (inline SVG, no extra dependency)                             */
/* ------------------------------------------------------------------ */

const ICON_PATHS = {
  clipboard: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </>
  ),
  sliders: (
    <>
      <line x1="21" x2="14" y1="4" y2="4" />
      <line x1="10" x2="3" y1="4" y2="4" />
      <line x1="21" x2="12" y1="12" y2="12" />
      <line x1="8" x2="3" y1="12" y2="12" />
      <line x1="21" x2="16" y1="20" y2="20" />
      <line x1="12" x2="3" y1="20" y2="20" />
      <line x1="14" x2="14" y1="2" y2="6" />
      <line x1="8" x2="8" y1="10" y2="14" />
      <line x1="16" x2="16" y1="18" y2="22" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  branch: (
    <>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  palette: (
    <>
      <circle cx="13.5" cy="6.5" r=".6" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".6" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".6" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".6" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </>
  ),
  home: (
    <>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </>
  ),
  check: (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </>
  ),
  grip: (
    <>
      {[5, 12, 19].map((cy) => (
        <g key={cy} stroke="none" fill="currentColor">
          <circle cx="9" cy={cy} r="1.5" />
          <circle cx="15" cy={cy} r="1.5" />
        </g>
      ))}
    </>
  ),
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Data helpers                                                        */
/* ------------------------------------------------------------------ */

let idCounter = 100;
const nextId = () => ++idCounter;

const QUESTION_TYPES = [
  "Multiple Choice",
  "Short Answer",
  "Long Answer",
  "Checkbox",
  "Rating",
  "Dropdown",
];

// Question types that use the options list (and conditional logic)
const OPTION_TYPES = ["Multiple Choice", "Checkbox", "Dropdown"];

const FONT_OPTIONS = [
  { label: "Inter / Arial", value: "Inter, Arial, sans-serif" },
  { label: "Roboto", value: "Roboto, Arial, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Verdana", value: "Verdana, sans-serif" },
];

const createOption = (text = "") => ({ id: nextId(), text });

const createQuestion = () => ({
  id: nextId(),
  title: "New question",
  description: "",
  type: "Multiple Choice",
  options: [createOption("Option 1"), createOption("Option 2")],
  allowComments: false,
  conditions: [],
  buttonText: "Continue",
});

const createInitialQuestions = () => [
  {
    id: nextId(),
    title: "How satisfied are you with our service?",
    description: "Tell us about your experience.",
    type: "Multiple Choice",
    options: [
      createOption("Very satisfied"),
      createOption("Satisfied"),
      createOption("Neutral"),
      createOption("Dissatisfied"),
    ],
    allowComments: false,
    conditions: [],
    buttonText: "Continue",
  },
  {
    id: nextId(),
    title: "Would you recommend us to a friend?",
    description: "Your feedback helps us improve.",
    type: "Multiple Choice",
    options: [
      createOption("Definitely"),
      createOption("Maybe"),
      createOption("Not at this time"),
    ],
    allowComments: true,
    conditions: [],
    buttonText: "Submit Survey",
  },
];

const DEFAULT_STYLE = {
  // Appearance
  backgroundColor: "#f2efff",
  backdropColor: "#17112f",
  backdropOpacity: 45,
  displayDelay: 0,
  cornerRadius: 16,
  // Question title styling
  titleColor: "#171536",
  titleFontSize: 25,
  fontFamily: FONT_OPTIONS[0].value,
  subtitleColor: "#66627f",
  subtitleFontSize: 14,
  // Option list style
  optionBackground: "#ffffff",
  optionBorder: "#d9d6ee",
  selectedBackground: "#eee9ff",
  selectedBorder: "#947fff",
  optionRadius: 12,
  // CTA button styling
  buttonColor: "#5636e8",
  buttonTextColor: "#ffffff",
  buttonRadius: 12,
  buttonFullWidth: true,
  // Cross button styling
  showCross: true,
  crossColor: "#171536",
};

const hexToRgba = (hex, alpha) => {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Drops conditions that point to a question that no longer exists
const pruneConditions = (list) => {
  const ids = new Set(list.map((q) => String(q.id)));
  return list.map((q) => ({
    ...q,
    conditions: q.conditions.filter(
      (c) => c.target === "next" || c.target === "thankyou" || ids.has(c.target)
    ),
  }));
};

/* ------------------------------------------------------------------ */
/* Small reusable controls                                             */
/* ------------------------------------------------------------------ */

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`switch ${checked ? "on" : ""}`}
      onClick={() => onChange(!checked)}
    />
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  multiline = false,
  rows = 3,
}) {
  const Control = multiline ? "textarea" : "input";

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        {...(multiline ? { rows } : {})}
      />
      {maxLength ? (
        <span className="field-counter">
          {value.length}/{maxLength}
        </span>
      ) : null}
    </div>
  );
}

function ColorRow({ label, value, onChange }) {
  return (
    <div className="style-row">
      <span className="style-row-label">{label}</span>

      <div className="swatch-group">
        <label className="swatch">
          <span className="swatch-fill" style={{ background: value }} />
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={label}
          />
        </label>
        <span className="hex">{value.toUpperCase()}</span>
      </div>
    </div>
  );
}

function RangeRow({ label, value, min, max, unit, onChange }) {
  const fill = ((value - min) / (max - min)) * 100;

  return (
    <div className="style-row range">
      <span className="style-row-label">{label}</span>

      <input
        type="range"
        className="range-input"
        min={min}
        max={max}
        value={value}
        style={{ "--fill": `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />

      <span className="range-value">
        {unit === "%" ? `${value}%` : `${value} ${unit}`}
      </span>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="style-row">
      <span className="style-row-label">{label}</span>
      <Switch checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export default function CampaignFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState("content");

  const [questions, setQuestions] = useState(createInitialQuestions);

  const [intro, setIntro] = useState({
    title: "We value your feedback",
    description:
      "This survey will only take a few minutes. Your feedback helps us improve.",
  });

  const [thankYou, setThankYou] = useState({
    title: "Thank You!",
    description: "Your response has been submitted successfully.",
  });

  const [style, setStyle] = useState(DEFAULT_STYLE);

  // Respondent selections inside the live preview: { [questionId]: optionId | optionId[] }
  const [previewPick, setPreviewPick] = useState({});
  const [previewRating, setPreviewRating] = useState({});
  const [previewStep, setPreviewStep] = useState(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState(true);
  const [dragOverId, setDragOverId] = useState(null);

  /* ---------- steps ---------- */

  const steps = [
    {
      id: "intro",
      title: "Introduction",
      subtitle: "Welcome screen",
      icon: <Icon name="home" size={16} />,
    },
    ...questions.map((q, i) => ({
      id: q.id,
      title: `Question ${i + 1}`,
      subtitle: q.title || q.type,
      icon: i + 1,
    })),
    {
      id: "thankyou",
      title: "Thank You Page",
      subtitle: "Completion screen",
      icon: <Icon name="check" size={16} />,
    },
  ];

  const isIntro = activeStep === 0;
  const isThankYou = activeStep === steps.length - 1;
  const currentQuestion = !isIntro && !isThankYou ? questions[activeStep - 1] : null;
  const currentPreviewStep = Math.min(previewStep, questions.length + 1);
  const isPreviewIntro = currentPreviewStep === 0;
  const isPreviewThankYou = currentPreviewStep === questions.length + 1;
  const previewQuestion = isPreviewIntro || isPreviewThankYou
    ? null
    : questions[currentPreviewStep - 1];

  /* ---------- question actions ---------- */

  const addQuestion = () => {
    const newQuestion = createQuestion();

    setQuestions((prev) => [...prev, newQuestion]);
    setActiveStep(questions.length + 1);
    setActiveTab("content");
  };

  const deleteQuestion = (id) => {
    const questionIndex = questions.findIndex((q) => q.id === id);

    if (questionIndex === -1) return;

    setQuestions((prev) => pruneConditions(prev.filter((q) => q.id !== id)));

    setActiveStep((current) => {
      const deletedStep = questionIndex + 1;

      if (current === deletedStep) return 0;
      if (current > deletedStep) return current - 1;

      return current;
    });
  };

  const changeQuestionCount = (value) => {
    const count = Math.min(50, Math.max(1, Number(value) || 1));

    setQuestions((prev) => {
      if (count > prev.length) {
        const additional = Array.from({ length: count - prev.length }, () =>
          createQuestion()
        );

        return [...prev, ...additional];
      }

      return pruneConditions(prev.slice(0, count));
    });

    setActiveStep(0);
  };

  // patch can be an object or a function (question) => object
  const patchQuestion = (id, patch) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, ...(typeof patch === "function" ? patch(q) : patch) }
          : q
      )
    );
  };

  /* ---------- option actions ---------- */

  const addOption = (question) => {
    const option = createOption(`Option ${question.options.length + 1}`);

    patchQuestion(question.id, (q) => ({ options: [...q.options, option] }));
  };

  const updateOption = (question, optionId, text) => {
    patchQuestion(question.id, (q) => ({
      options: q.options.map((o) => (o.id === optionId ? { ...o, text } : o)),
    }));
  };

  const removeOption = (question, optionId) => {
    patchQuestion(question.id, (q) => ({
      options: q.options.filter((o) => o.id !== optionId),
      conditions: q.conditions.filter((c) => c.optionId !== optionId),
    }));
  };

  const moveOption = (question, fromId, toId) => {
    if (fromId === toId) return;

    patchQuestion(question.id, (q) => {
      const list = [...q.options];
      const from = list.findIndex((o) => o.id === fromId);
      const to = list.findIndex((o) => o.id === toId);

      if (from === -1 || to === -1) return {};

      const [moved] = list.splice(from, 1);
      list.splice(to, 0, moved);

      return { options: list };
    });
  };

  /* ---------- condition actions ---------- */

  const addCondition = (question) => {
    const condition = {
      id: nextId(),
      optionId: question.options[0]?.id ?? null,
      target: "next",
    };

    patchQuestion(question.id, (q) => ({
      conditions: [...q.conditions, condition],
    }));
  };

  const updateCondition = (question, conditionId, patch) => {
    patchQuestion(question.id, (q) => ({
      conditions: q.conditions.map((c) =>
        c.id === conditionId ? { ...c, ...patch } : c
      ),
    }));
  };

  const removeCondition = (question, conditionId) => {
    patchQuestion(question.id, (q) => ({
      conditions: q.conditions.filter((c) => c.id !== conditionId),
    }));
  };

  /* ---------- style + preview actions ---------- */

  const updateStyle = (key, value) => {
    setStyle((prev) => ({ ...prev, [key]: value }));
  };

  const pickPreviewOption = (question, optionId) => {
    setPreviewPick((prev) => {
      if (question.type === "Checkbox") {
        const current = Array.isArray(prev[question.id]) ? prev[question.id] : [];

        return {
          ...prev,
          [question.id]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }

      return { ...prev, [question.id]: optionId };
    });
  };

  const advancePreview = () => {
    if (isPreviewThankYou) {
      setPreviewPick({});
      setPreviewRating({});
      setPreviewStep(0);
      return;
    }

    setPreviewStep((step) => Math.min(step + 1, questions.length + 1));
  };

  const isPicked = (question, optionId) => {
    const pick = previewPick[question.id];

    return question.type === "Checkbox"
      ? Array.isArray(pick) && pick.includes(optionId)
      : pick === optionId;
  };

  const changeQuestionType = (question, type) => {
    patchQuestion(question.id, { type });

    // a stored preview answer has a different shape per type, so start fresh
    setPreviewPick((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
  };

  /* ---------------------------------------------------------------- */
  /* CONTENT TAB                                                       */
  /* ---------------------------------------------------------------- */

  const renderIntroEditor = () => (
    <>
      <div className="panel-heading">
        <div className="panel-badge">
          <Icon name="home" size={22} />
        </div>

        <div className="panel-heading-text">
          <h2>Introduction Page</h2>
          <p>Configure the opening screen of your survey</p>
        </div>
      </div>

      <TextField
        id="intro-title"
        label="Introduction Title"
        value={intro.title}
        maxLength={100}
        placeholder="Enter introduction title"
        onChange={(title) => setIntro((prev) => ({ ...prev, title }))}
      />

      <TextField
        id="intro-description"
        label="Description"
        value={intro.description}
        maxLength={300}
        multiline
        rows={4}
        placeholder="Write your introduction"
        onChange={(description) => setIntro((prev) => ({ ...prev, description }))}
      />

      <div className="field">
        <label htmlFor="question-count">Number of Survey Questions</label>
        <input
          id="question-count"
          type="number"
          min="1"
          max="50"
          value={questions.length}
          onChange={(e) => changeQuestionCount(e.target.value)}
        />
        <span className="field-hint">
          Changing this number creates or removes question sections automatically.
        </span>
      </div>
    </>
  );

  const renderThankYouEditor = () => (
    <>
      <div className="panel-heading">
        <div className="panel-badge">
          <Icon name="check" size={22} />
        </div>

        <div className="panel-heading-text">
          <h2>Thank You Page</h2>
          <p>Configure the completion screen of your survey</p>
        </div>
      </div>

      <TextField
        id="thankyou-title"
        label="Thank You Title"
        value={thankYou.title}
        maxLength={100}
        onChange={(title) => setThankYou((prev) => ({ ...prev, title }))}
      />

      <TextField
        id="thankyou-description"
        label="Thank You Description"
        value={thankYou.description}
        maxLength={300}
        multiline
        rows={4}
        onChange={(description) =>
          setThankYou((prev) => ({ ...prev, description }))
        }
      />
    </>
  );

  const renderQuestionEditor = (q) => {
    const hasOptions = OPTION_TYPES.includes(q.type);
    const laterQuestions = questions.slice(activeStep);
    const optionShape = q.type === "Checkbox" ? "square" : "";

    return (
      <>
        <div className="panel-heading">
          <div className="panel-badge">{activeStep}</div>

          <div className="panel-heading-text">
            <h2>Question {activeStep}</h2>
            <p>Configure your survey question</p>
          </div>

          <button
            type="button"
            className="icon-button danger"
            onClick={() => deleteQuestion(q.id)}
            title="Delete question"
            aria-label={`Delete question ${activeStep}`}
          >
            <Icon name="trash" size={20} />
          </button>
        </div>

        <TextField
          id="question-title"
          label="Question Title"
          value={q.title}
          maxLength={100}
          placeholder="Enter your question"
          onChange={(title) => patchQuestion(q.id, { title })}
        />

        <TextField
          id="question-description"
          label="Description"
          value={q.description}
          maxLength={200}
          multiline
          rows={2}
          placeholder="Add a short description (optional)"
          onChange={(description) => patchQuestion(q.id, { description })}
        />

        <div className="field">
          <label htmlFor="question-type">Question Type</label>
          <select
            id="question-type"
            value={q.type}
            onChange={(e) => changeQuestionType(q, e.target.value)}
          >
            {QUESTION_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* OPTIONS */}
        {hasOptions && (
          <>
            <div className="options-header">
              <h3>Options</h3>

              <button
                type="button"
                className="btn-outline"
                onClick={() => addOption(q)}
              >
                <Icon name="plus" size={16} />
                Add Option
              </button>
            </div>

            <div className="option-list">
              {q.options.map((option) => (
                <div
                  key={option.id}
                  className={`option-row ${
                    dragOverId === option.id ? "drag-over" : ""
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverId(option.id);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    moveOption(q, Number(e.dataTransfer.getData("text/plain")), option.id);
                    setDragOverId(null);
                  }}
                >
                  <span
                    className="drag-handle"
                    draggable
                    title="Drag to reorder"
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", String(option.id));
                      e.dataTransfer.effectAllowed = "move";
                      const row = e.currentTarget.closest(".option-row");
                      if (row) e.dataTransfer.setDragImage(row, 20, 20);
                    }}
                    onDragEnd={() => setDragOverId(null)}
                  >
                    <Icon name="grip" size={18} />
                  </span>

                  <span className={`option-mark ${optionShape}`} />

                  <input
                    className="option-input"
                    value={option.text}
                    placeholder="Option text"
                    aria-label="Option text"
                    onChange={(e) => updateOption(q, option.id, e.target.value)}
                  />

                  <button
                    type="button"
                    className="icon-ghost danger"
                    onClick={() => removeOption(q, option.id)}
                    disabled={q.options.length <= 2}
                    title={
                      q.options.length <= 2
                        ? "At least two options are required"
                        : "Remove option"
                    }
                    aria-label="Remove option"
                  >
                    <Icon name="trash" size={18} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ALLOW COMMENTS */}
        <div className="feature-card">
          <div className="feature-card-row">
            <span className="feature-icon">
              <Icon name="chat" size={22} />
            </span>

            <div className="feature-text">
              <h4>Allow Additional Comments</h4>
              <p>Let users add more feedback (optional)</p>
            </div>

            <Switch
              checked={q.allowComments}
              onChange={(allowComments) => patchQuestion(q.id, { allowComments })}
              label="Allow additional comments"
            />
          </div>
        </div>

        {/* CONDITIONAL LOGIC */}
        {hasOptions && (
          <div className="feature-card">
            <div className="feature-card-row">
              <span className="feature-icon">
                <Icon name="branch" size={22} />
              </span>

              <div className="feature-text">
                <h4>Conditional Logic</h4>
                <p>Redirect based on selected option (mock implementation)</p>
              </div>

              <button
                type="button"
                className="btn-outline"
                onClick={() => addCondition(q)}
              >
                <Icon name="plus" size={16} />
                Add Condition
              </button>
            </div>

            {q.conditions.length > 0 && (
              <div className="condition-list">
                {q.conditions.map((condition) => (
                  <div key={condition.id} className="condition-row">
                    <span>If answer is</span>

                    <select
                      value={condition.optionId ?? ""}
                      aria-label="Selected option"
                      onChange={(e) =>
                        updateCondition(q, condition.id, {
                          optionId: Number(e.target.value),
                        })
                      }
                    >
                      {q.options.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.text || "Untitled option"}
                        </option>
                      ))}
                    </select>

                    <span>go to</span>

                    <select
                      value={condition.target}
                      aria-label="Redirect target"
                      onChange={(e) =>
                        updateCondition(q, condition.id, {
                          target: e.target.value,
                        })
                      }
                    >
                      <option value="next">Next question</option>
                      {laterQuestions.slice(1).map((later, i) => (
                        <option key={later.id} value={String(later.id)}>
                          Question {activeStep + i + 2}
                        </option>
                      ))}
                      <option value="thankyou">Thank You Page</option>
                    </select>

                    <button
                      type="button"
                      className="icon-ghost danger"
                      onClick={() => removeCondition(q, condition.id)}
                      title="Remove condition"
                      aria-label="Remove condition"
                    >
                      <Icon name="trash" size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SUBMIT BUTTON TEXT */}
        <TextField
          id="question-button-text"
          label="Submit Button Text"
          value={q.buttonText}
          maxLength={30}
          placeholder="Continue"
          onChange={(buttonText) => patchQuestion(q.id, { buttonText })}
        />
      </>
    );
  };

  const renderContentTab = () => {
    if (isIntro) return renderIntroEditor();
    if (isThankYou) return renderThankYouEditor();
    if (currentQuestion) return renderQuestionEditor(currentQuestion);
    return null;
  };

  /* ---------------------------------------------------------------- */
  /* STYLING TAB                                                       */
  /* ---------------------------------------------------------------- */

  const renderStylingTab = () => (
    <>
      <div className="panel-heading">
        <div className="panel-badge">
          <Icon name="palette" size={22} />
        </div>

        <div className="panel-heading-text">
          <h2>Survey Styling</h2>
          <p>Customize the look and feel of your survey</p>
        </div>
      </div>

      <section className="style-section">
        <h3>Appearance</h3>

        <ColorRow
          label="Background Color"
          value={style.backgroundColor}
          onChange={(v) => updateStyle("backgroundColor", v)}
        />
        <ColorRow
          label="Backdrop Color"
          value={style.backdropColor}
          onChange={(v) => updateStyle("backdropColor", v)}
        />
        <RangeRow
          label="Backdrop Opacity"
          value={style.backdropOpacity}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => updateStyle("backdropOpacity", v)}
        />
        <RangeRow
          label="Display Delay"
          value={style.displayDelay}
          min={0}
          max={30}
          unit="sec"
          onChange={(v) => updateStyle("displayDelay", v)}
        />
        <RangeRow
          label="Corner Radius"
          value={style.cornerRadius}
          min={0}
          max={32}
          unit="px"
          onChange={(v) => updateStyle("cornerRadius", v)}
        />
      </section>

      <section className="style-section">
        <h3>Question Title Styling</h3>

        <ColorRow
          label="Title Color"
          value={style.titleColor}
          onChange={(v) => updateStyle("titleColor", v)}
        />
        <RangeRow
          label="Font Size"
          value={style.titleFontSize}
          min={14}
          max={40}
          unit="px"
          onChange={(v) => updateStyle("titleFontSize", v)}
        />

        <div className="style-field">
          <label htmlFor="font-family">Font Family</label>
          <select
            id="font-family"
            value={style.fontFamily}
            onChange={(e) => updateStyle("fontFamily", e.target.value)}
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </div>

        <ColorRow
          label="Subtitle Color"
          value={style.subtitleColor}
          onChange={(v) => updateStyle("subtitleColor", v)}
        />
        <RangeRow
          label="Subtitle Font Size"
          value={style.subtitleFontSize}
          min={10}
          max={24}
          unit="px"
          onChange={(v) => updateStyle("subtitleFontSize", v)}
        />
      </section>

      <section className="style-section">
        <h3>Option List Style</h3>

        <ColorRow
          label="Option Background"
          value={style.optionBackground}
          onChange={(v) => updateStyle("optionBackground", v)}
        />
        <ColorRow
          label="Option Border"
          value={style.optionBorder}
          onChange={(v) => updateStyle("optionBorder", v)}
        />
        <ColorRow
          label="Selected Background"
          value={style.selectedBackground}
          onChange={(v) => updateStyle("selectedBackground", v)}
        />
        <ColorRow
          label="Selected Border"
          value={style.selectedBorder}
          onChange={(v) => updateStyle("selectedBorder", v)}
        />
        <RangeRow
          label="Option Corner Radius"
          value={style.optionRadius}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => updateStyle("optionRadius", v)}
        />
      </section>

      <section className="style-section">
        <h3>CTA Button Styling</h3>

        <ColorRow
          label="Button Color"
          value={style.buttonColor}
          onChange={(v) => updateStyle("buttonColor", v)}
        />
        <ColorRow
          label="Button Text Color"
          value={style.buttonTextColor}
          onChange={(v) => updateStyle("buttonTextColor", v)}
        />
        <RangeRow
          label="Button Corner Radius"
          value={style.buttonRadius}
          min={0}
          max={32}
          unit="px"
          onChange={(v) => updateStyle("buttonRadius", v)}
        />
        <ToggleRow
          label="Occupy Full Width"
          checked={style.buttonFullWidth}
          onChange={(v) => updateStyle("buttonFullWidth", v)}
        />
      </section>

      <section className="style-section">
        <h3>Cross Button Styling</h3>

        <ToggleRow
          label="Enable Cross Button"
          checked={style.showCross}
          onChange={(v) => updateStyle("showCross", v)}
        />

        {style.showCross && (
          <ColorRow
            label="Cross Color"
            value={style.crossColor}
            onChange={(v) => updateStyle("crossColor", v)}
          />
        )}
      </section>
    </>
  );

  /* ---------------------------------------------------------------- */
  /* LIVE PREVIEW                                                      */
  /* ---------------------------------------------------------------- */

  const titleStyle = {
    color: style.titleColor,
    fontSize: `${style.titleFontSize}px`,
  };

  const subtitleStyle = {
    color: style.subtitleColor,
    fontSize: `${style.subtitleFontSize}px`,
  };

  const fieldStyle = {
    background: style.optionBackground,
    borderColor: style.optionBorder,
    borderRadius: `${style.optionRadius}px`,
  };

  const ctaStyle = {
    background: style.buttonColor,
    color: style.buttonTextColor,
    borderRadius: `${style.buttonRadius}px`,
    width: style.buttonFullWidth ? "100%" : "auto",
  };

  const ctaLabel = isPreviewIntro
    ? "Continue →"
    : isPreviewThankYou
      ? "Start again"
      : previewQuestion?.buttonText || "Continue";

  const renderPreviewQuestion = (q) => (
    <div key={q.id}>
      <h2 className="preview-title" style={titleStyle}>
        {q.title || "Untitled question"}
      </h2>

      {q.description && (
        <p className="preview-subtitle" style={subtitleStyle}>
          {q.description}
        </p>
      )}

      {q.type === "Short Answer" && (
        <input
          className="preview-field"
          style={fieldStyle}
          placeholder="Your answer..."
        />
      )}

      {q.type === "Long Answer" && (
        <textarea
          className="preview-field"
          style={fieldStyle}
          placeholder="Your answer..."
          rows={3}
        />
      )}

      {(q.type === "Multiple Choice" || q.type === "Checkbox") && (
        <div
          className="preview-options"
          role={q.type === "Checkbox" ? "group" : "radiogroup"}
        >
          {q.options.map((option) => {
            const picked = isPicked(q, option.id);

            return (
              <button
                type="button"
                key={option.id}
                className={`preview-option ${picked ? "selected" : ""}`}
                style={{
                  background: picked
                    ? style.selectedBackground
                    : style.optionBackground,
                  borderColor: picked ? style.selectedBorder : style.optionBorder,
                  borderRadius: `${style.optionRadius}px`,
                  color: style.titleColor,
                }}
                aria-pressed={picked}
                onClick={() => pickPreviewOption(q, option.id)}
              >
                <span
                  className={`preview-mark ${
                    q.type === "Checkbox" ? "square" : "round"
                  }`}
                  style={{
                    borderColor: picked ? style.selectedBorder : "#c4bfdc",
                    background: picked ? style.selectedBorder : "#ffffff",
                  }}
                />
                <span>{option.text || "Untitled option"}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === "Dropdown" && (
        <select className="preview-field" style={fieldStyle} defaultValue="">
          <option value="" disabled>
            Select an option
          </option>
          {q.options.map((option) => (
            <option key={option.id}>{option.text || "Untitled option"}</option>
          ))}
        </select>
      )}

      {q.type === "Rating" && (
        <div className="preview-rating" role="group" aria-label="Rate from 1 to 5">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              type="button"
              key={rating}
              className={`preview-rating-star ${
                rating <= (previewRating[q.id] || 0) ? "selected" : ""
              }`}
              aria-label={`${rating} star${rating === 1 ? "" : "s"}`}
              aria-pressed={previewRating[q.id] === rating}
              onClick={() =>
                setPreviewRating((prev) => ({ ...prev, [q.id]: rating }))
              }
            >
              ★
            </button>
          ))}
        </div>
      )}

      {q.allowComments && (
        <textarea
          className="preview-field"
          style={fieldStyle}
          placeholder="Add a comment (optional)"
          rows={2}
        />
      )}
    </div>
  );

  /* ---------------------------------------------------------------- */
  /* RENDER                                                            */
  /* ---------------------------------------------------------------- */

  return (
    <div className="builder">
      {/* HEADER */}
      <header className="builder-header">
        <div>
          <h1>Form Builder</h1>
          <p>Create and customize your survey</p>
        </div>

        <span className="save-status">● Changes saved locally</span>
      </header>

      <div className="builder-layout">
        {/* LEFT CAMPAIGN FLOW */}
        <aside className="campaign-flow">
          <div className="flow-header">
            <h2>Campaign Flow</h2>
            <span>Survey Structure</span>
          </div>

          <div className="flow-steps">
            {steps.map((step, index) => {
              const isQuestion = index > 0 && index < steps.length - 1;

              return (
                <div
                  key={step.id}
                  className={`flow-step ${activeStep === index ? "active" : ""}`}
                  onClick={() => setActiveStep(index)}
                >
                  <div className="step-icon">{step.icon}</div>

                  <div className="step-info">
                    <h3>{step.title}</h3>
                    <p>{step.subtitle}</p>
                  </div>

                  {isQuestion && (
                    <button
                      className="delete-question"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteQuestion(step.id);
                      }}
                      title="Delete question"
                      aria-label={`Delete ${step.title}`}
                    >
                      ×
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <button className="add-question" onClick={addQuestion}>
            + Add Question
          </button>
        </aside>

        {/* CENTER EDITOR */}
        <main className="editor-panel">
          <div className="editor-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "content"}
              className={`editor-tab ${activeTab === "content" ? "selected" : ""}`}
              onClick={() => setActiveTab("content")}
            >
              <Icon name="clipboard" size={20} />
              Content
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "styling"}
              className={`editor-tab ${activeTab === "styling" ? "selected" : ""}`}
              onClick={() => setActiveTab("styling")}
            >
              <Icon name="sliders" size={20} />
              Styling
            </button>
          </div>

          <div className="editor-content">
            {activeTab === "content" ? renderContentTab() : renderStylingTab()}
          </div>
        </main>

        {/* RIGHT LIVE PREVIEW */}
        <aside className="preview-panel">
          <div className="preview-header">
            <div>
              <h3>Live Preview</h3>
              <span>Respondent View</span>
            </div>

            <span className="live-indicator">● Live</span>
          </div>

          <div className="preview-stage" style={{ fontFamily: style.fontFamily }}>
            {/* fake page behind the popup so the backdrop is visible */}
            <div className="mock-page" aria-hidden="true">
              <div className="mock-bar wide" />
              <div className="mock-bar" />
              <div className="mock-bar short" />
              <div className="mock-block" />
              <div className="mock-bar" />
              <div className="mock-bar short" />
            </div>

            {isPreviewOpen ? (
              <div
                className="preview-backdrop"
                style={{
                  background: hexToRgba(
                    style.backdropColor,
                    style.backdropOpacity / 100
                  ),
                }}
              >
                <div
                  className="preview-card"
                  style={{
                    background: style.backgroundColor,
                    borderRadius: `${style.cornerRadius}px`,
                  }}
                >
                  {style.showCross && (
                    <button
                      type="button"
                      className="preview-cross"
                      style={{ color: style.crossColor }}
                      aria-label="Close survey"
                      onClick={() => setIsPreviewOpen(false)}
                    >
                      <Icon name="x" size={16} />
                    </button>
                  )}

                  {isPreviewIntro && (
                    <>
                      <h2 className="preview-title" style={titleStyle}>
                        {intro.title}
                      </h2>
                      <p className="preview-subtitle" style={subtitleStyle}>
                        {intro.description}
                      </p>
                    </>
                  )}

                  {isPreviewThankYou && (
                    <>
                      <h2 className="preview-title" style={titleStyle}>
                        {thankYou.title}
                      </h2>
                      <p className="preview-subtitle" style={subtitleStyle}>
                        {thankYou.description}
                      </p>
                    </>
                  )}

                  {previewQuestion && renderPreviewQuestion(previewQuestion)}

                  <button
                    type="button"
                    className="preview-cta"
                    style={ctaStyle}
                    onClick={advancePreview}
                  >
                    {ctaLabel}
                  </button>
                </div>
              </div>
            ) : (
              <div className="preview-closed">
                <p>Survey preview is closed.</p>
                <button
                  type="button"
                  className="preview-reopen"
                  onClick={() => setIsPreviewOpen(true)}
                >
                  Reopen preview
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}