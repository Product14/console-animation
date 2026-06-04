import { useEffect, useRef } from "react";
import gsap from "gsap";
import Frame2147240757 from "@/imports/Frame2147240757/Frame2147240757";

export default function DashboardWithAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let tableAnimation: gsap.core.Tween | null = null;
    let ctaTimeline: gsap.core.Timeline | null = null;
    let clonedRows: Node[] = [];

    // Wait for DOM to fully render
    const timeoutId = setTimeout(() => {
      // ============ TABLE SCROLLING ANIMATION ============
      const allRows = containerRef.current?.querySelectorAll('[data-name="Row"]');

      if (allRows && allRows.length > 0) {
        const rowsContainer = allRows[0].parentElement;
        if (rowsContainer) {
          const rows = Array.from(rowsContainer.children);

          // Clone the rows twice for seamless infinite scroll
          for (let i = 0; i < 2; i++) {
            rows.forEach((row) => {
              const clone = row.cloneNode(true);
              rowsContainer.appendChild(clone);
              clonedRows.push(clone);
            });
          }

          // Calculate total height of original rows
          let totalHeight = 0;
          rows.forEach((row) => {
            totalHeight += (row as HTMLElement).offsetHeight;
          });

          console.log(`Table animation: ${rows.length} rows, ${totalHeight}px total height`);

          // Create infinite scroll animation
          tableAnimation = gsap.to(rowsContainer, {
            y: -totalHeight,
            duration: 20,
            ease: "none",
            repeat: -1,
            onRepeat: () => {
              gsap.set(rowsContainer, { y: 0 });
            },
          });
        }
      }

      // ============ APPLYING SMART MATCH CTA ANIMATION ============
      // Find the Applying Smart Match button
      const ctaButton = containerRef.current?.querySelector(
        'div[style*="linear-gradient(91.3053deg"]'
      );

      if (ctaButton) {
        console.log("Found CTA button - adding animation");

        // Create pulsing animation timeline
        ctaTimeline = gsap.timeline({ repeat: -1 });

        // Pulse scale
        ctaTimeline.to(ctaButton, {
          scale: 1.05,
          duration: 0.8,
          ease: "power1.inOut",
        });

        ctaTimeline.to(ctaButton, {
          scale: 1,
          duration: 0.8,
          ease: "power1.inOut",
        });

        // Add glow effect animation (preserving gradient colors)
        gsap.to(ctaButton, {
          boxShadow: "0px 4px 20px rgba(127, 106, 242, 0.8), 0px 8px 32px rgba(127, 106, 242, 0.4)",
          duration: 1.6,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        });

        // Animate the loading spinner inside
        const spinner = ctaButton.querySelector("circle");
        if (spinner) {
          gsap.to(spinner, {
            rotation: 360,
            duration: 1.5,
            ease: "none",
            repeat: -1,
            transformOrigin: "50% 50%",
          });
        }
      }

      // ============ GRADIENT OVERLAY ANIMATION ============
      // Find the gradient overlay
      const gradientOverlay = containerRef.current?.querySelector(
        'div[style*="linear-gradient(167.218deg"]'
      );

      if (gradientOverlay) {
        console.log("Found gradient overlay - adding subtle pulse");
        // Add subtle pulsing opacity effect
        gsap.to(gradientOverlay, {
          opacity: 0.6,
          duration: 2,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if (tableAnimation) {
        tableAnimation.kill();
      }
      if (ctaTimeline) {
        ctaTimeline.kill();
      }
      // Remove cloned rows
      if (clonedRows.length > 0 && containerRef.current) {
        const allRows = containerRef.current.querySelectorAll('[data-name="Row"]');
        if (allRows.length > 0) {
          const rowsContainer = allRows[0].parentElement;
          clonedRows.forEach((clone) => {
            if (rowsContainer && clone.parentNode === rowsContainer) {
              rowsContainer.removeChild(clone);
            }
          });
        }
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="size-full overflow-hidden">
      <style>
        {`
          /* ============ TABLE ANIMATIONS ============ */
          /* Make table scrollable area visible */
          [data-name="Table"] > div {
            overflow: hidden !important;
          }

          /* Smooth animation */
          [data-name="content-container"] > div:last-child {
            will-change: transform;
          }

          /* Ensure table doesn't break during animation */
          [data-name="content-container"] {
            position: relative;
          }

          /* Keep header visible during scroll */
          [data-name="Row Header"] {
            position: relative !important;
            z-index: 10;
          }

          /* ============ CTA BUTTON ANIMATIONS ============ */
          /* Add smooth transitions to CTA button */
          div[style*="linear-gradient(91.3053deg"] {
            will-change: transform, box-shadow;
            transition: all 0.3s ease;
          }

          div[style*="linear-gradient(91.3053deg"]:hover {
            cursor: pointer;
            transform: scale(1.02);
          }

          /* ============ INVENTORY CARD FIX ============ */
          /* Fix donut chart positioning */
          [data-name="Donut Chart"] {
            flex-shrink: 0;
            width: 84px;
            height: 84px;
          }

          /* Fix inventory card container height */
          .bg-white[class*="h-[136px]"] {
            height: auto !important;
            min-height: 140px;
          }

          /* Properly center donut chart content */
          [data-name="Chart-container"] {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Fix the "Total" label positioning in donut chart */
          [data-name="Donut Chart"] + div + div {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            z-index: 10;
          }

          /* Improve spacing in inventory stats */
          .bg-white[class*="h-[136px]"] .flex.gap-\\[24px\\] {
            align-items: center;
            width: 100%;
          }

          /* Better legend alignment */
          .flex.flex-col.gap-\\[12px\\].items-start:has(.flex.gap-\\[12px\\].items-center) {
            justify-content: center;
          }

          /* ============ TABLE UI FIXES ============ */

          /* Fix table container */
          [data-name="Table"] {
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          }

          /* Improve table row borders */
          [data-name="Row"] {
            border-top: 1px solid rgba(0, 0, 0, 0.06) !important;
            transition: background-color 0.2s ease;
          }

          [data-name="Row"]:hover {
            background-color: rgba(70, 0, 242, 0.02) !important;
          }

          /* Fix row header styling */
          [data-name="Row Header"] {
            background: #f7f7f7 !important;
            border-bottom: 1px solid rgba(0, 0, 0, 0.1) !important;
            font-weight: 600;
            position: sticky;
            top: 0;
            z-index: 10;
          }

          /* Improve cell padding and alignment */
          [data-name^="Cell"] > div,
          [data-name^="Header Cell"] > div {
            padding: 12px !important;
          }

          /* Fix checkbox alignment */
          [data-name="checkbox-container"] {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Fix image containers in table cells */
          [data-name="Row"] img {
            object-fit: cover;
            border-radius: 6px;
          }

          /* Improve vehicle name/title readability */
          [data-name="Row"] p[class*="Semi_Bold"] {
            line-height: 1.4 !important;
            margin-bottom: 4px;
          }

          /* Fix VIN and stock number styling */
          [data-name="Row"] p[class*="text-[12px]"] {
            color: rgba(0, 0, 0, 0.5) !important;
          }

          /* Improve badge styling (NEW badge) */
          .bg-\\[\\#9328ff\\] {
            background: linear-gradient(135deg, #9328ff 0%, #7c1fd6 100%) !important;
            box-shadow: 0 2px 4px rgba(147, 40, 255, 0.2);
          }

          /* Fix status badges */
          [data-name="Row"] [class*="bg-[#"] {
            border-radius: 4px;
            font-size: 10px;
            font-weight: 600;
          }

          /* Improve cell content alignment */
          [data-name^="Cell #"] {
            display: flex;
            align-items: center;
          }

          /* Fix column widths for better layout */
          [data-name="Header Cell #0"],
          [data-name="Cell #0"] {
            min-width: 48px;
            max-width: 48px;
          }

          /* Vehicle info column */
          [data-name="Header Cell #1"],
          [data-name="Cell #1"] {
            min-width: 320px;
          }

          /* Fix more menu button */
          [data-name="more_vert"] {
            cursor: pointer;
            opacity: 0.6;
            transition: opacity 0.2s ease;
          }

          [data-name="more_vert"]:hover {
            opacity: 1;
          }

          /* Improve progress bars in cells */
          [data-name="Row"] .bg-\\[\\#027a48\\],
          [data-name="Row"] .bg-\\[\\#f1a504\\],
          [data-name="Row"] .bg-\\[\\#d13313\\] {
            border-radius: 4px;
            height: 6px;
          }

          /* Fix avatar/profile images */
          [data-name="Row"] [class*="rounded-[100px]"] img {
            border-radius: 100px;
          }

          /* Improve number formatting in cells */
          [data-name="Row"] p[class*="font-semibold"] {
            color: rgba(0, 0, 0, 0.9);
          }

          /* Fix table responsiveness */
          [data-name="content-container"] {
            min-width: 100%;
            overflow-x: visible;
          }

          /* Improve scroll performance */
          [data-name="Table"] {
            backface-visibility: hidden;
            transform: translateZ(0);
          }

          /* Fix header cell borders */
          [data-name^="Header Cell"] {
            border-right: 1px solid rgba(0, 0, 0, 0.06);
          }

          /* Remove double borders */
          [data-name^="Cell"] > div[aria-hidden] {
            display: none;
          }

          /* Improve price display */
          [data-name="Row"] p[class*="\\$"] {
            font-weight: 600;
            color: rgba(0, 0, 0, 0.8);
          }

          /* Fix days count styling */
          [data-name="Row"] .flex.gap-\\[4px\\].items-center {
            white-space: nowrap;
          }

          /* Improve table cell vertical alignment */
          [data-name="Row"] > div {
            align-items: center;
          }

          /* Fix the "Add Cost Price" popup */
          .drop-shadow-\\[0px_4px_17px_rgba\\(0\\,0\\,0\\,0\\.15\\)\\] {
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1);
          }

          /* Improve SVG icon colors in table */
          [data-name="Row"] svg path[fill*="8F8F8F"] {
            transition: fill 0.2s ease;
          }

          [data-name="Row"]:hover svg path[fill*="8F8F8F"] {
            fill: rgba(70, 0, 242, 0.6);
          }
        `}
      </style>
      <Frame2147240757 />
    </div>
  );
}
