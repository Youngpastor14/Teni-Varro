import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ContactPageProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  email: string;
  location: string;
  service: string;
  roomType: string;
  timing: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Spatial Consultation',
  'Single Room Design',
  'Compact Home Direction',
  'Not sure yet',
];

const ROOM_OPTIONS = [
  'Living room',
  'Bedroom',
  'Studio',
  'Multiple rooms',
];

const TIMING_OPTIONS = [
  'As soon as possible',
  'Within the next few months',
  'Planning ahead',
];

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    location: '',
    service: preselectedService || 'Spatial Consultation',
    roomType: 'Living room',
    timing: 'Within the next few months',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share a brief note about your space and its main challenge.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      fullName: '',
      email: '',
      location: '',
      service: 'Spatial Consultation',
      roomType: 'Living room',
      timing: 'Within the next few months',
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="page-transition pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial contact column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
              Contact
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.1rem)] leading-[1.03] font-normal text-[#222220]">
              Book a consultation
            </h1>
            <p className="mt-5 text-[0.98rem] leading-[1.72] text-[#3A3935] max-w-md">
              Tell me a little about the room you want to rework, how you use it daily, and what feels hardest to solve right now.
            </p>

            <div className="mt-10 space-y-6 pt-8 border-t border-[#D6CCBE] text-[0.9375rem]">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#5B5750] mb-1">
                  Direct email
                </p>
                <a
                  href="mailto:hello@tenivarro.com"
                  className="text-[#222220] underline decoration-[#D6CCBE] underline-offset-4 hover:decoration-[#B5603C] hover:text-[#8D4527] transition-colors"
                >
                  hello@tenivarro.com
                </a>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#5B5750] mb-1">
                  Studio location
                </p>
                <p className="text-[#222220]">Lagos, Nigeria</p>
                <p className="text-sm text-[#5B5750] mt-0.5">
                  In-person consultations in Lagos and remote sessions elsewhere.
                </p>
              </div>
            </div>

            <div className="mt-10 aspect-[4/3] bg-[#EAE2D7] overflow-hidden max-w-md">
              <SafeImage
                src={IMAGES.bedroomCorner}
                alt="Calm bedroom dressing corner with floating oak vanity ledge, leaning arched mirror, and terracotta vase with olive branch"
                className="w-full h-full object-cover object-center"
                containerClassName="w-full h-full"
              />
            </div>
          </div>

          {/* Right front-end form column */}
          <div className="lg:col-span-7 bg-[#FBF8F3] border border-[#D6CCBE] p-6 sm:p-10 lg:p-12">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#4C5036] text-[#F4EFE8] mb-6">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-[2.2rem] leading-[1.1] font-normal text-[#222220]">
                  Your consultation note is ready
                </h2>
                <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#3A3935] max-w-lg">
                  Thank you, {values.fullName}. This preview form does not send emails to a server, so no message was transmitted externally. Below is a summary of what you entered.
                </p>

                <dl className="mt-8 divide-y divide-[#D6CCBE] border-y border-[#D6CCBE] text-sm">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#5B5750]">Email</dt>
                    <dd className="sm:col-span-2 text-[#222220]">{values.email}</dd>
                  </div>
                  {values.location.trim() && (
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#5B5750]">Location</dt>
                      <dd className="sm:col-span-2 text-[#222220]">{values.location}</dd>
                    </div>
                  )}
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#5B5750]">Service</dt>
                    <dd className="sm:col-span-2 text-[#222220]">{values.service}</dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#5B5750]">Room focus</dt>
                    <dd className="sm:col-span-2 text-[#222220]">{values.roomType}</dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#5B5750]">Timing</dt>
                    <dd className="sm:col-span-2 text-[#222220]">{values.timing}</dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#5B5750]">Notes</dt>
                    <dd className="sm:col-span-2 text-[#222220] leading-relaxed">
                      {values.message}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center justify-center px-6 py-3.5 bg-[#222220] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div>
                  <h2 className="font-serif text-[2rem] leading-[1.1] font-normal text-[#222220]">
                    Tell me about your space
                  </h2>
                  <p className="mt-2 text-xs text-[#5B5750]">
                    Front-end inquiry preview. Fields marked required must be completed before submitting.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                    >
                      Your name *
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'full-name-error' : undefined}
                      placeholder="Your full name"
                      className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] placeholder:text-[#5B5750]/60 focus:border-[#B5603C] focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p id="full-name-error" className="mt-1.5 text-xs text-[#8D4527]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email-address"
                      className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                    >
                      Email address *
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="you@example.com"
                      className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] placeholder:text-[#5B5750]/60 focus:border-[#B5603C] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-[#8D4527]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                    >
                      City or neighborhood
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={values.location}
                      onChange={(e) => setValues({ ...values, location: e.target.value })}
                      placeholder="Ikoyi, Lagos"
                      className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] placeholder:text-[#5B5750]/60 focus:border-[#B5603C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                    >
                      Service interest
                    </label>
                    <select
                      id="service-select"
                      value={values.service}
                      onChange={(e) => setValues({ ...values, service: e.target.value })}
                      className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] focus:border-[#B5603C] focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset>
                  <legend className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-3">
                    Room focus
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {ROOM_OPTIONS.map((room) => {
                      const active = values.roomType === room;
                      return (
                        <button
                          key={room}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setValues({ ...values, roomType: room })}
                          className={`py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#222220] text-[#F4EFE8] border-[#222220]'
                              : 'bg-transparent text-[#3A3935] border-[#D6CCBE] hover:border-[#222220]'
                          }`}
                        >
                          {room}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="timing-select"
                    className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                  >
                    Preferred timing
                  </label>
                  <select
                    id="timing-select"
                    value={values.timing}
                    onChange={(e) => setValues({ ...values, timing: e.target.value })}
                    className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] focus:border-[#B5603C] focus:outline-none transition-colors"
                  >
                    {TIMING_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block text-xs font-medium tracking-[0.04em] text-[#222220] mb-2"
                  >
                    About the room and its main constraint *
                  </label>
                  <textarea
                    id="project-notes"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'notes-error' : undefined}
                    placeholder="Share how you use the room, natural light direction, and what currently feels tight or cluttered."
                    className="w-full bg-[#F4EFE8] border-b border-[#222220]/35 px-3 py-3 text-[0.9375rem] text-[#222220] placeholder:text-[#5B5750]/60 focus:border-[#B5603C] focus:outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p id="notes-error" className="mt-1.5 text-xs text-[#8D4527]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium tracking-[0.015em] hover:bg-[#8D4527] transition-colors cursor-pointer"
                  >
                    Request consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
