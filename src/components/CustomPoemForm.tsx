import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";

const FORMSPREE_FORM_ID = "mredzkyq";

const inputClass =
  "w-full rounded-sm border border-cream/10 bg-charcoal-light/50 px-4 py-3 font-serif text-cream placeholder:text-cream-muted/50 transition-colors duration-300 focus:border-cream/25 focus:outline-none focus:ring-1 focus:ring-cream/10";

const labelClass =
  "mb-2 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase";

const poemOccasionOptions = [
  "Birthday",
  "Love",
  "Grief",
  "Healing",
  "Celebration",
  "Just because",
  "Something else",
];

const poemRecipientOptions = [
  "Partner",
  "Friend",
  "Parent",
  "Child",
  "Myself",
  "Someone grieving",
  "Something else",
];

function ChoiceGroup({
  name,
  options,
}: {
  name: string;
  options: string[];
}) {
  const [selected, setSelected] = useState("");

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = selected === option;
        const isReceded = selected !== "" && !isSelected;

        return (
          <label
            key={option}
            data-selected={isSelected}
            data-receded={isReceded}
            className="group flex w-full origin-left scale-100 cursor-pointer items-center gap-3 rounded-full border border-cream/10 bg-charcoal-light/40 px-4 py-3 font-serif text-sm text-cream-muted opacity-100 transition-all duration-300 hover:scale-100 hover:border-cream/25 hover:bg-cream/5 data-[receded=true]:w-fit data-[receded=true]:scale-90 data-[receded=true]:justify-self-start data-[receded=true]:gap-2 data-[receded=true]:border-cream/5 data-[receded=true]:bg-charcoal-light/20 data-[receded=true]:px-3 data-[receded=true]:py-2 data-[receded=true]:text-xs data-[receded=true]:text-cream-muted/55 data-[receded=true]:opacity-75 data-[selected=true]:border-cream/50 data-[selected=true]:bg-cream/10 data-[selected=true]:text-cream data-[selected=true]:shadow-[0_0_24px_rgba(241,228,198,0.08)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cream/30"
          >
            <input
              type="radio"
              name={name}
              value={option}
              onChange={() => setSelected(option)}
              className="peer sr-only"
            />
            <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-cream/35 bg-charcoal transition-all duration-300 group-data-[receded=true]:h-2.5 group-data-[receded=true]:w-2.5 peer-checked:border-cream peer-checked:bg-cream peer-focus-visible:ring-2 peer-focus-visible:ring-cream/30" />
            <span className="transition-colors duration-300 peer-checked:text-cream">{option}</span>
          </label>
        );
      })}
    </div>
  );
}

export function CustomPoemForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-lg rounded-sm border border-cream/15 bg-charcoal-light/40 px-8 py-12 text-center"
      >
        <p className="font-display text-xl text-cream">Your words have reached me.</p>
        <p className="mt-4 font-serif text-cream-muted">
          Thank you for sharing your story. I will read it with care and be in
          touch soon.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg text-left"
    >
      <input type="hidden" name="_subject" value="Custom Poem Request — Euphoric Literature" />

      <div className="mb-6">
        <label htmlFor="name" className={labelClass}>
          Your name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          autoComplete="name"
          className={inputClass}
          placeholder="How should I address you?"
        />
        <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
      </div>

      <div className="mb-6">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          className={inputClass}
          placeholder="Where can I reach you?"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
      </div>

      <fieldset className="mb-6">
        <legend className={labelClass}>
          Occasion <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
        </legend>
        <ChoiceGroup name="occasion" options={poemOccasionOptions} />
        <label htmlFor="occasion-details" className="mt-4 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase">
          Tell me more <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
        </label>
        <textarea
          id="occasion-details"
          name="occasion_details"
          rows={3}
          className={`${inputClass} mt-2 min-h-[6rem] resize-y`}
          placeholder="If the circle does not say it all, share the occasion in your own words."
        />
      </fieldset>

      <fieldset className="mb-6">
        <legend className={labelClass}>
          Recipient <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
        </legend>
        <ChoiceGroup name="recipient" options={poemRecipientOptions} />
        <label htmlFor="recipient-details" className="mt-4 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase">
          Name or details <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
        </label>
        <input
          id="recipient-details"
          type="text"
          name="recipient_details"
          className={`${inputClass} mt-2`}
          placeholder="Share their name, relationship, or anything I should know."
        />
      </fieldset>

      <div className="mb-8">
        <label htmlFor="message" className={labelClass}>
          Your story
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={`${inputClass} min-h-[9rem] resize-y`}
          placeholder="Share what you want the poem to hold—the feelings, the person, the moment. Take your time."
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
      </div>

      <ValidationError errors={state.errors} className="mb-4 text-sm text-red-300/90" />

      <button
        type="submit"
        disabled={state.submitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state.submitting ? "Sending…" : "Send Request"}
      </button>
    </motion.form>
  );
}
