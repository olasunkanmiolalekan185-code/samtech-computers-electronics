import { type FormEvent, type RefObject, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_ADDRESS,
  FORM_SERVICE_OPTIONS,
  MAPS_URL,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
  SECONDARY_PHONE_HREF,
  WHATSAPP_BASE_URL,
  type ServiceOptionValue,
} from '../data/samtechData';

interface OrderSectionProps {
  selectedService: ServiceOptionValue | '';
  onServiceChange: (value: ServiceOptionValue | '') => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface PreparedRequest {
  message: string;
  whatsappUrl: string;
  customerName: string;
  service: string;
}

export function OrderSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: OrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('');
  const [problem, setProblem] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [preparedRequest, setPreparedRequest] = useState<PreparedRequest | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedDevice = device.trim();
    const trimmedProblem = problem.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (phoneDigits.length < 7) {
      setErrorMessage('Please enter a valid phone number with at least 7 digits.');
      return;
    }

    if (!selectedService) {
      setErrorMessage('Please select a service from the list.');
      return;
    }

    if (!trimmedProblem) {
      setErrorMessage('Please describe the device issue or service you need.');
      return;
    }

    const message =
      `NEW SAMTECH SERVICE REQUEST\n\n` +
      `Name: ${trimmedName}\n` +
      `Customer phone: ${trimmedPhone}\n` +
      `Service: ${selectedService}\n` +
      `Device: ${trimmedDevice || 'Not specified'}\n` +
      `Problem/details: ${trimmedProblem}\n\n` +
      `Sent from the Samtech website.`;

    const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;

    setPreparedRequest({
      message,
      whatsappUrl,
      customerName: trimmedName,
      service: selectedService,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(preparedRequest.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="order"
      className="border-y border-white/10 bg-[#0c1525] py-20 lg:py-24"
    >
      <div className="mx-auto grid w-[min(1160px,92%)] grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-3 text-sm font-semibold text-[#60aaff]">
            Service request
          </p>
          <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-white">
            Let&apos;s fix your technology problem.
          </h2>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#9aa9bd]">
            Tell us about your device and the problem you are experiencing.
            Prepare your request below and send it directly to us on WhatsApp.
          </p>

          <dl className="mt-8 divide-y divide-white/10 border-t border-white/10">
            <div className="py-4">
              <dt className="text-sm font-semibold text-white">
                WhatsApp / Phone
              </dt>
              <dd className="mt-1 font-mono text-sm tabular-nums text-[#6db6ff]">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                >
                  {PRIMARY_PHONE_DISPLAY}
                </a>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-sm font-semibold text-white">
                Alternative phone number
              </dt>
              <dd className="mt-1 font-mono text-sm tabular-nums text-[#6db6ff]">
                <a
                  href={SECONDARY_PHONE_HREF}
                  className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                >
                  {SECONDARY_PHONE_DISPLAY}
                </a>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-sm font-semibold text-white">
                Business address
              </dt>
              <dd className="mt-1 text-sm text-[#9aa9bd]">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#6db6ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                >
                  {BUSINESS_ADDRESS}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-white/10 bg-[#101a2b] p-6 sm:p-8">
            {preparedRequest ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#18b96b]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Service request ready for WhatsApp
                    </h3>
                    <p className="mt-1 text-sm text-[#9aa9bd]">
                      Thank you, {preparedRequest.customerName}. Your{' '}
                      {preparedRequest.service} request is formatted and ready
                      to send.
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto rounded-lg border border-white/10 bg-[#080e1b] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#c5d0df]">
                  {preparedRequest.message}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={preparedRequest.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#18b96b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#149f5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18b96b]"
                  >
                    <span>Send Request on WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-[#eaf2ff] transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#18b96b]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPreparedRequest(null)}
                  className="text-xs font-semibold text-[#63adff] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                >
                  Edit details or start another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-xl font-bold text-white">
                  Request a service
                </h3>
                <p className="mt-1 text-sm text-[#9aa9bd]">
                  Fill in your device details to generate a WhatsApp service
                  ticket.
                </p>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-5 flex items-center gap-2.5 rounded-lg border border-red-400/35 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    <AlertCircle
                      className="h-4 w-4 shrink-0 text-red-300"
                      aria-hidden="true"
                    />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="mb-1.5 block text-sm font-medium text-[#eaf2ff]"
                    >
                      Your full name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-lg border border-[#293b53] bg-[#0a1321] px-3.5 py-2.5 text-sm text-white placeholder-[#6f829c] transition-colors outline-none focus:border-[#1685ff]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="mb-1.5 block text-sm font-medium text-[#eaf2ff]"
                    >
                      Your phone number
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0801 234 5678"
                      required
                      className="w-full rounded-lg border border-[#293b53] bg-[#0a1321] px-3.5 py-2.5 font-mono text-sm text-white placeholder-[#6f829c] transition-colors outline-none focus:border-[#1685ff]"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="service-select"
                      className="mb-1.5 block text-sm font-medium text-[#eaf2ff]"
                    >
                      Select a service
                    </label>
                    <select
                      id="service-select"
                      value={selectedService}
                      onChange={(e) =>
                        onServiceChange(
                          e.target.value as ServiceOptionValue | '',
                        )
                      }
                      required
                      className="w-full rounded-lg border border-[#293b53] bg-[#0a1321] px-3.5 py-2.5 text-sm text-white transition-colors outline-none focus:border-[#1685ff]"
                    >
                      <option value="">Choose a service</option>
                      {FORM_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="device-model"
                      className="mb-1.5 block text-sm font-medium text-[#eaf2ff]"
                    >
                      Device model
                    </label>
                    <input
                      id="device-model"
                      type="text"
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      placeholder="e.g. HP ProBook, Tecno Camon"
                      className="w-full rounded-lg border border-[#293b53] bg-[#0a1321] px-3.5 py-2.5 text-sm text-white placeholder-[#6f829c] transition-colors outline-none focus:border-[#1685ff]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="problem-details"
                    className="mb-1.5 block text-sm font-medium text-[#eaf2ff]"
                  >
                    Describe the problem or service needed
                  </label>
                  <textarea
                    id="problem-details"
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="Tell us what you need..."
                    rows={4}
                    required
                    className="w-full resize-y rounded-lg border border-[#293b53] bg-[#0a1321] px-3.5 py-2.5 text-sm text-white placeholder-[#6f829c] transition-colors outline-none focus:border-[#1685ff]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1685ff] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0868d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
                >
                  <span>Prepare WhatsApp Order</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="mt-3 text-xs text-[#9aa9bd]">
                  Your request opens safely in WhatsApp with your device
                  details pre-filled.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
