import React, { useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { BUDGET_SCENARIOS } from '../data/budgetScenarios';
import {
  BUDGET_ALLOCATIONS,
  BUDGET_DISCLAIMER,
} from '../data/budgetAllocations';
import { calculateDemoBudget } from '../utils/calculateDemoBudget';
import { formatINR } from '../utils/formatPrice';

export function WeddingBudgetAllocation() {
  const [selectedBudget, setSelectedBudget] = useState(2000000);

  const preview = useMemo(
    () => calculateDemoBudget(selectedBudget, BUDGET_ALLOCATIONS),
    [selectedBudget]
  );

  return (
    <section
      id="budget-allocation"
      className="leo-section bg-[#EEE8F4]/55 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XX — UNDERSTANDING WEDDING PRIORITIES"
          title="Make Room for What Matters Most."
          scriptAccent="A Beautiful Celebration, Thoughtfully Planned"
          description="Explore how a fictional wedding budget might be distributed across different celebration categories."
        />

        {/* Predefined Scenario Amount Buttons */}
        <div className="mt-10 bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-8 lg:p-10 rounded-[2px]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#917447] mb-3">
            Select a Hypothetical Scenario Amount
          </p>
          <div
            role="radiogroup"
            aria-label="Illustrative fictional wedding budget amounts"
            className="flex flex-wrap gap-2.5"
          >
            {BUDGET_SCENARIOS.map((sc) => {
              const isSelected = selectedBudget === sc.amount;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedBudget(sc.amount)}
                  className={`min-h-[44px] px-4 py-2 text-sm font-bold rounded-[3px] border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                      : 'bg-[#FAF8F5] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>

          {/* Large Selected Budget Figure */}
          <div
            aria-live="polite"
            className="mt-8 pt-6 border-t border-[#DED6DA] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#706771] font-bold">
                Selected Fictional Scenario Total
              </p>
              <p className="font-display text-4xl sm:text-5xl text-[#392C3E] mt-1">
                {formatINR(preview.selectedBudget)}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#706771]">
              Arbitrary educational example · Total Allocation:{' '}
              <strong className="text-[#392C3E]">
                {preview.totalPercentage}% ({formatINR(preview.totalAmount)})
              </strong>
            </p>
          </div>

          {/* Horizontal Allocation Bars + Accessible Data List */}
          <div className="mt-8 space-y-4">
            {preview.rows.map((row) => (
              <div
                key={row.id}
                className="bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <div>
                    <span className="font-bold text-sm sm:text-base text-[#392C3E]">
                      {row.category}
                    </span>
                    <span className="ml-2 text-xs text-[#706771]">
                      ({row.percentage}%)
                    </span>
                  </div>
                  <span className="font-display text-xl sm:text-2xl text-[#875363] font-semibold">
                    {formatINR(row.amount)}
                  </span>
                </div>

                <div
                  className="w-full h-2.5 bg-[#DED6DA]/60 rounded-[2px] overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${row.percentage}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#554E56]">{row.note}</p>
              </div>
            ))}
          </div>

          <DemoNotice className="mt-8">{BUDGET_DISCLAIMER}</DemoNotice>
        </div>
      </div>
    </section>
  );
}
