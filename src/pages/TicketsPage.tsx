import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MatchStep } from '@/components/tickets/MatchStep';
import { SeatStep, type SelectedSeat } from '@/components/tickets/SeatStep';
import { VerifyStep } from '@/components/tickets/VerifyStep';
import { NEXT_HOME_MATCH, SPRING_TICKET_MATCHES, type MatchItem } from '@/data/matches';
import { TACTILE_SPRING } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { useLenis } from 'lenis/react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';

type Step = 1 | 2 | 3;

export function TicketsPage() {
  const [searchParams] = useSearchParams();
  const initialMatchParam = searchParams.get('match');
  const initialMatch =
    SPRING_TICKET_MATCHES.find((m) => m.id === initialMatchParam && m.canBuyTickets) ??
    NEXT_HOME_MATCH;

  const [step, setStep] = useState<Step>(initialMatchParam ? 2 : 1);
  const [selectedMatch, setSelectedMatch] = useState<MatchItem>(initialMatch);
  const [selectedSeat, setSelectedSeat] = useState<SelectedSeat | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [step, lenis]);

  const steps: { id: Step; label: string }[] = [
    { id: 1, label: '01  Матч' },
    { id: 2, label: '02  Место' },
    { id: 3, label: '03  Проверка' },
  ];

  const handleSelectMatch = (match: MatchItem) => {
    setSelectedMatch(match);
    setStep(2);
  };

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1264px] flex-1 px-4 pt-6 pb-16 sm:px-8 lg:px-14">
        {/* Top navigation + stepper pills */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex h-[36px] items-center gap-1.5 rounded-full border border-[#d9d7d0] bg-white px-4 text-[13px] font-bold text-[#171613] transition-colors hover:border-[#171613] hover:bg-[#f3f2ee]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>На главную</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {steps.map((s) => {
              const active = step === s.id;
              const disabled = s.id === 3 && !selectedSeat;
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => !disabled && setStep(s.id)}
                  className={cn(
                    'relative z-10 h-[31px] min-w-[108px] rounded-full px-4 text-[12px] font-bold transition-colors whitespace-nowrap',
                    active
                      ? 'text-white'
                      : disabled
                      ? 'cursor-not-allowed bg-[#f3f2ee] text-[#9e9b93]'
                      : 'cursor-pointer bg-[#f3f2ee] text-[#60605a] hover:text-[#171613]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="ticket-stepper-pill"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 -z-10 rounded-full bg-[#171613]"
                    />
                  )}
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && <MatchStep key="step-1" onSelectMatch={handleSelectMatch} />}
          {step === 2 && (
            <SeatStep
              key="step-2"
              match={selectedMatch}
              selectedSeat={selectedSeat}
              onSelectSeat={setSelectedSeat}
              onBack={() => setStep(1)}
              onProceed={() => selectedSeat && setStep(3)}
            />
          )}
          {step === 3 && selectedSeat && (
            <VerifyStep
              key="step-3"
              match={selectedMatch}
              seat={selectedSeat}
              onEditSeat={() => setStep(2)}
              onBackToMatches={() => setStep(1)}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
