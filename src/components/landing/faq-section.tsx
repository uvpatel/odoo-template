"use client";

import * as React from "react";
import { IconPlus, IconMinus } from "@tabler/icons-react";

const faqs = [
  {
    question: "What is Dayflow?",
    answer:
      "Dayflow is a Human Resource Management System (HRMS) built to organize attendance tracking, time-off requests and approvals, employee directories, organization structure, and payroll management in one workspace.",
  },
  {
    question: "Who can use Dayflow?",
    answer:
      "Dayflow supports employees, managers, HR specialists, and administrators—each with access to relevant workflows from daily clock-ins and leave applications to approvals, directory management, and payroll.",
  },
  {
    question: "How does attendance tracking work?",
    answer:
      "Employees can clock in and clock out from the dashboard or attendance view. Dayflow tracks elapsed shift hours, daily attendance logs (Present, Late, On leave, Absent), weekly timesheets, and regularization requests.",
  },
  {
    question: "How do leave approvals work?",
    answer:
      "Employees submit Paid, Sick, Casual, or Unpaid leave requests with dates and reasons. Managers and HR review pending requests in the Leave Approvals queue and approve or reject them with immediate status updates.",
  },
  {
    question: "What does the employee directory provide?",
    answer:
      "The People section centralizes employee profiles, contact details, department assignments, onboarding records, and role views so teams stay organized as the company grows.",
  },
  {
    question: "How does payroll management work?",
    answer:
      "Dayflow includes salary structure definitions (Basic Salary, HRA, Special Allowance, Provident Fund, and Professional Tax) alongside a payslip registry tracking Draft, Processed, and Paid statuses.",
  },
  {
    question: "How do users access their workspace?",
    answer:
      "Users sign in with email and password or GitHub authentication via Better Auth, which routes authenticated sessions directly into the Dayflow dashboard.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="border-t border-[var(--rule-strong)] pt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-3">
          <span className="type-eyebrow text-[var(--accent)]">Questions</span>
          <h2 className="type-page-title text-[var(--ink)]">
            Frequently asked.
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            Straightforward answers about how Dayflow works today.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question} className="py-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md"
                >
                  <span className="text-[15px] font-medium text-[var(--ink)]">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <IconMinus
                      className="size-4 shrink-0 text-[var(--accent)]"
                      stroke={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <IconPlus
                      className="size-4 shrink-0 text-[var(--muted)]"
                      stroke={1.75}
                      aria-hidden="true"
                    />
                  )}
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-4 pr-8 text-[14px] leading-relaxed text-[var(--muted)]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
