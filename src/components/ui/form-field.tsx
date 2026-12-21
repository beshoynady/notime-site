/**
 * A labelled text field in the quote brief's look (prototype `.q-f`): a real <label>, the
 * "(optional)" mark, the input or textarea, and its error right below it. The error is tied to
 * the field with `aria-describedby`, so a screen reader reads it when the field takes focus.
 */
import "./form-field.css";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** The id of a field's error line. */
export const errorId = (fieldId: string) => `${fieldId}-error`;

/** An error line under a field or a group, or nothing when there is no error. */
export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="fld-error">
      {children}
    </p>
  );
}

interface FieldFrame {
  id: string;
  label: string;
  /** "(optional)" / «(اختياري)», shown after the label when the field may stay empty. */
  optional?: string;
  error?: string;
}

type InputFieldProps = FieldFrame & { multiline?: false } & Omit<InputHTMLAttributes<HTMLInputElement>, "id">;
type TextareaFieldProps = FieldFrame & { multiline: true } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;

/** One field; pass `multiline` for a textarea. Extra props, `className` included, go to the input itself. */
export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const { id, label, optional, error, className, multiline, ...control } = props;
  const inputClass = cn("fld-input", className);
  const described = { "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId(id) : undefined };
  return (
    <div className="fld">
      <label className="fld-label" htmlFor={id}>
        {label}
        {optional && (
          <>
            {" "}
            <em>{optional}</em>
          </>
        )}
      </label>
      {multiline ? (
        <textarea id={id} className={inputClass} {...described} {...(control as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input id={id} className={inputClass} {...described} {...(control as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      <FieldError id={errorId(id)}>{error}</FieldError>
    </div>
  );
}
