// Each 1600 × 1200 product example uses the same toolbar at a different scale.
// Keep US labels proportional to the shared screenshots at every breakpoint.
const toolbar = {
  generation: "translate(0 0)",
  clinical: "translate(60 137.5)",
  preferences: "translate(-22 61) scale(.878)",
};

export default function ScheduleLabels({
  panel,
}: {
  panel: keyof typeof toolbar;
}) {
  const generating = panel === "generation";
  const background = generating ? "#bfbfbf" : "white";
  return (
    <svg
      viewBox="0 0 1600 1200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fontFamily="Arial, sans-serif"
    >
      <g
        transform={toolbar[panel]}
        textAnchor="middle"
        fontSize="14"
        fill="#172332"
      >
        <rect
          x="405"
          y="296"
          width="87"
          height="27"
          fill={generating ? "#bbb" : "#f9fafb"}
        />
        <rect
          x="505"
          y="296"
          width="87"
          height="27"
          fill={generating ? "#bbb" : "#f9fafb"}
        />
        <text x="449" y="315">
          11/16/2026
        </text>
        <text x="549" y="315">
          12/13/2026
        </text>
        <rect x="1175" y="296" width="95" height="28" fill={background} />
        <text x="1222" y="315" fill={generating ? "#076783" : "#078fb6"}>
          Reschedule
        </text>
        <rect
          x="120"
          y="325"
          width="56"
          height="17"
          fill={generating ? "#afbec2" : "#e7f8fc"}
        />
        <text x="148" y="337" fontSize="8" fontWeight="bold" fill="#086b88">
          My Schedule
        </text>
      </g>
      {generating && (
        <g fill="white">
          <rect x="575" y="518" width="450" height="42" />
          <text x="582" y="548" fontSize="24" fontWeight="bold" fill="#1845af">
            Generating Schedules For You...
          </text>
          <rect x="575" y="603" width="450" height="50" />
          <text x="582" y="623" fontSize="14" fill="black">
            We’re balancing your staffing requirements, employment rules and
            <tspan x="582" dy="20">
              staff requests to find the best schedule.
            </tspan>
          </text>
        </g>
      )}
      {panel === "preferences" && (
        <>
          <rect x="1150" y="789" width="335" height="27" fill="white" />
          <text
            x="1155"
            y="808"
            fontSize="12"
            fontStyle="italic"
            fontWeight="bold"
            fill="#503ac5"
          >
            Special shift requests used this schedule period: 1 of 2
          </text>
        </>
      )}
    </svg>
  );
}
