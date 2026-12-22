import React from 'react';

/**
 * Exact geometric vector match of the Eko Elektrofrigo company logo snowflake
 * (hollow center ring + 6 radial arms with outward-angled V-branches).
 */
export const LogoSnowflake = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      stroke="currentColor"
      strokeWidth="32"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="256" cy="256" r="50" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 256 256)`}>
          <path d="M256 206 L256 44" />
          <path d="M256 144 L184 86" />
          <path d="M256 144 L328 86" />
        </g>
      ))}
    </svg>
  );
};
