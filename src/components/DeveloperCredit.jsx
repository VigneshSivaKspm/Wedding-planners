import React from 'react';
import { BRAND } from '../config/brand';

export function DeveloperCredit() {
  return (
    <div className="leo-developer-credit-row">
      <p className="leo-developer-credit-text">
        <span>Crafted By</span>
        <a
          href={BRAND.developerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="leo-developer-credit-link"
        >
          {BRAND.developerName}
        </a>
      </p>
    </div>
  );
}
