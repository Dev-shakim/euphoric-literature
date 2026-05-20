import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";

const FORMSPREE_FORM_ID = "mredzkyq";

const inputClass =
  "w-full rounded-sm border border-cream/10 bg-charcoal-light/50 px-4 py-3 font-serif text-cream placeholder:text-cream-muted/50 transition-colors duration-300 focus:border-cream/25 focus:outline-none focus:ring-1 focus:ring-cream/10";

const labelClass =
  "mb-2 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase";

const cardOccasionOptions = [
  "Birthday",
  "Anniversary",
  "Thank you",
  "Love note",
  "Sympathy",
  "Celebration",
  "Something else",
];

const toneStyleOptions = [
  "Tender",
  "Romantic",
  "Soft",
  "Sacred",
  "Joyful",
  "Funny",
  "Something else",
];

const cardRecipientOptions = [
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
  required = false,
}: {
  name: string;
  options: string[];
  required?: boolean;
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
              required={required}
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

export function CardsRequestForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl rounded-sm border border-cream/15 bg-charcoal-light/40 px-8 py-12 text-center"
      >
        <p className="font-display text-xl text-cream">Your card request has arrived.</p>
        <p className="mt-4 font-serif text-cream-muted">
          Thank you for trusting me with these keepsake words. I will read your
          note with care and be in touch soon.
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
      className="mx-auto max-w-2xl text-left"
    >
      <input type="hidden" name="_subject" value="Cards Request — Euphoric Literature" />
      <input type="hidden" name="request_type" value="Cards" />

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="card-name" className={labelClass}>
            Your name
          </label>
          <input
            id="card-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="How should I address you?"
          />
          <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </div>

        <div>
          <label htmlFor="card-email" className={labelClass}>
            Email
          </label>
          <input
            id="card-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="Where can I reach you?"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset>
          <legend className={labelClass}>
            Card occasion
          </legend>
          <ChoiceGroup name="card_occasion" options={cardOccasionOptions} required />
          <label htmlFor="card-occasion-details" className="mt-4 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase">
            Tell me more <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
          </label>
          <textarea
            id="card-occasion-details"
            name="card_occasion_details"
            rows={3}
            className={`${inputClass} mt-2 min-h-[6rem] resize-y`}
            placeholder="Share the occasion in your own words if you want to."
          />
          <ValidationError prefix="Card occasion" field="card_occasion" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </fieldset>

        <fieldset>
          <legend className={labelClass}>
            Recipient
          </legend>
          <ChoiceGroup name="recipient" options={cardRecipientOptions} required />
          <label htmlFor="card-recipient-details" className="mt-4 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase">
            Name or details <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
          </label>
          <input
            id="card-recipient-details"
            type="text"
            name="recipient_details"
            className={`${inputClass} mt-2`}
            placeholder="Share their name, relationship, or anything I should know."
          />
          <ValidationError prefix="Recipient" field="recipient" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </fieldset>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset>
          <legend className={labelClass}>
            Tone or style
          </legend>
          <ChoiceGroup name="tone_style" options={toneStyleOptions} required />
          <label htmlFor="card-tone-details" className="mt-4 block font-display text-xs tracking-[0.2em] text-cream-muted uppercase">
            Add a note <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
          </label>
          <textarea
            id="card-tone-details"
            name="tone_style_details"
            rows={3}
            className={`${inputClass} mt-2 min-h-[6rem] resize-y`}
            placeholder="Describe the feeling if none of the circles fully fit."
          />
          <ValidationError prefix="Tone or style" field="tone_style" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </fieldset>

        <div>
          <label htmlFor="card-length" className={labelClass}>
            Preferred wording length
          </label>
          <select
            id="card-length"
            name="preferred_wording_length"
            required
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              Choose a length
            </option>
            <option value="Short and sweet">Short and sweet</option>
            <option value="A few heartfelt lines">A few heartfelt lines</option>
            <option value="Full card message">Full card message</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <ValidationError prefix="Preferred wording length" field="preferred_wording_length" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="card-message" className={labelClass}>
          Message or story
        </label>
        <textarea
          id="card-message"
          name="message"
          required
          rows={7}
          className={`${inputClass} min-h-[10rem] resize-y`}
          placeholder="Share what you want the card to hold: the person, the occasion, the memories, and anything you want said gently."
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-2 text-sm text-red-300/90" />
      </div>

      <div className="mt-6">
        <label htmlFor="card-deadline" className={labelClass}>
          Deadline <span className="normal-case tracking-normal text-cream-muted/60">(optional)</span>
        </label>
        <input
          id="card-deadline"
          type="text"
          name="deadline"
          className={inputClass}
          placeholder="When would you need the wording?"
        />
      </div>

      <ValidationError errors={state.errors} className="mt-6 text-sm text-red-300/90" />

      <button
        type="submit"
        disabled={state.submitting}
        className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state.submitting ? "Sending..." : "Send Card Request"}
      </button>
    </motion.form>
  );
}
