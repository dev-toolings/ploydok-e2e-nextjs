import { useId } from "react"
import type { Finish } from "./data"

export type View = "ouvert" | "dos" | "profil"
export function Device({ finish, view }: { finish: Finish; view: View }) {
  const id = "mac" + useId().replace(/[^a-zA-Z0-9]/g, "")
  const ref = (name: string) => "url(#" + id + name + ")"
  const dark = finish.id === "midnight"
  const tones: Record<string, string[]> = {
    sky: ["#c4f4ff", "#5db7fa", "#207ada", "#083596", "#061d56"],
    silver: ["#e3f7ff", "#abbfe5", "#5c72b4", "#343872", "#151d45"],
    sand: ["#fff3c9", "#ffbd8b", "#f47a83", "#9f386d", "#521e48"],
    midnight: ["#bce3ff", "#6996ed", "#4f53be", "#2d1f6b", "#0e133b"],
  }
  const [light, mid, blue, deep, shade] = tones[finish.id]
  return (
    <svg
      viewBox="0 0 1200 780"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + "case"} x1="0" x2="1" y1="0" y2=".8">
          <stop stopColor={dark ? "#7c8799" : "#f5fbff"} />
          <stop offset=".45" stopColor={finish.hex} />
          <stop offset="1" stopColor={dark ? "#2d3340" : "#a2aab5"} />
        </linearGradient>
        <linearGradient id={id + "lip"} x2="1" y2="0">
          <stop stopColor="#263546" />
          <stop offset=".008" stopColor={finish.hex} />
          <stop offset=".018" stopColor="white" />
          <stop offset=".04" stopColor={finish.hex} />
          <stop offset=".13" stopColor={dark ? "#343845" : "#969eab"} />
          <stop offset=".46" stopColor={finish.hex} />
          <stop offset=".81" stopColor={dark ? "#272933" : "#959fad"} />
          <stop offset=".96" stopColor={finish.hex} />
          <stop offset=".985" stopColor="#fff" />
          <stop offset="1" stopColor="#414959" />
        </linearGradient>
        <linearGradient id={id + "metal"} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="white" stopOpacity=".95" />
          <stop offset=".06" stopColor="white" stopOpacity=".05" />
          <stop offset=".55" stopColor="#050813" stopOpacity=".04" />
          <stop offset="1" stopColor="#050813" stopOpacity=".65" />
        </linearGradient>
        <radialGradient id={id + "shadow"}>
          <stop stopColor="#101521" stopOpacity=".38" />
          <stop offset=".68" stopColor="#1f2c46" stopOpacity=".18" />
          <stop offset="1" stopColor="#1f2c46" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "bg"} x1=".2" y1=".9" x2=".95" y2=".1">
          <stop stopColor={shade} />
          <stop offset=".5" stopColor={blue} />
          <stop offset=".87" stopColor={mid} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <linearGradient id={id + "ribbon"} x1=".2" y1=".06" x2=".8" y2=".9">
          <stop stopColor={light} />
          <stop offset=".25" stopColor={mid} />
          <stop offset=".55" stopColor={blue} />
          <stop offset=".85" stopColor={deep} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
        <linearGradient id={id + "glass"} x1=".15" y1=".18" x2=".8" y2=".66">
          <stop stopColor={deep} />
          <stop offset=".54" stopColor={blue} />
          <stop offset=".86" stopColor={mid} />
          <stop offset=".96" stopColor={light} />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <linearGradient id={id + "crest"} x1=".1" y1=".2" x2=".9" y2=".6">
          <stop stopColor={light} />
          <stop offset=".16" stopColor={mid} />
          <stop offset=".52" stopColor={blue} />
          <stop offset=".83" stopColor={deep} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
        <clipPath id={id + "display"}>
          <rect x="163" y="98" width="874" height="551" rx="14" />
        </clipPath>
      </defs>
      {view === "profil" ? (
        <g transform="translate(0 376)">
          <ellipse cx="600" cy="50" rx="562" ry="28" fill={ref("shadow")} />
          <rect x="110" y="29" width="79" height="15" rx="7" fill="#303038" />
          <rect x="1010" y="29" width="79" height="15" rx="7" fill="#303038" />
          <rect
            x="65"
            y="-19"
            width="1070"
            height="54"
            rx="14"
            fill={ref("lip")}
          />
          <rect
            x="65"
            y="-19"
            width="1070"
            height="54"
            rx="14"
            fill={ref("metal")}
          />
          <path d="M66 -2H1134" stroke="#181c21" strokeWidth="4" />
          <path d="M66 1H1134" stroke="white" opacity=".8" />
          {[110, 226, 294].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="9"
              width={i ? 44 : 82}
              height="13"
              rx="6.5"
              stroke="#a2a5ab"
              strokeWidth="2"
              fill="#25252a"
            />
          ))}
          <path
            d="M121 15h59m56 0h24m44 0h24"
            stroke={finish.hex}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <>
          <ellipse cx="600" cy="699" rx="585" ry="29" fill={ref("shadow")} />
          <ellipse cx="600" cy="691" rx="548" ry="10" fill={ref("shadow")} />
          <rect
            x="148"
            y="82"
            width="904"
            height="598"
            rx="30"
            fill={ref("case")}
            stroke="#656a74"
            strokeWidth="1.8"
          />
          {view === "ouvert" ? (
            <g>
              <rect
                x="151"
                y="85"
                width="898"
                height="591"
                rx="27"
                fill="#0b0c0e"
              />
              <g clipPath={ref("display")}>
                <rect
                  x="163"
                  y="98"
                  width="874"
                  height="551"
                  fill={ref("bg")}
                />
                <path
                  fill={ref("ribbon")}
                  d="M105 88 782 5C675 244 638 338 462 405S110 439 76 788Z"
                />
                <path
                  fill={ref("glass")}
                  d="M102 97C327 506 622 48 926 64 690 140 723 477 359 593L95 777Z"
                />
                <path
                  fill={ref("ribbon")}
                  d="M99 143C320 599 783 5 1038 83L1050 694H102Z"
                />
                <path
                  fill={ref("glass")}
                  d="M87 220C358 819 739 1 1099 124 777 204 832 641 550 780L91 720Z"
                />
                <path
                  fill={ref("crest")}
                  d="M87 300C409 860 800 59 1131 167L1150 758H89Z"
                />
                <path
                  fill={ref("glass")}
                  d="M93 388C388 893 813 108 1129 236L1151 747H88Z"
                />
                <path
                  fill={ref("ribbon")}
                  d="M66 480C466 918 732 246 1163 258L1142 715H87Z"
                />
                <path
                  fill={ref("glass")}
                  d="M234 699C623 665 812 202 1130 341L1105 767Z"
                />
                <path
                  fill={ref("crest")}
                  d="M344 726C740 575 804 317 1113 350L1116 741Z"
                />
              </g>
              <path
                d="M539 96h122v11q0 12-12 12h-98q-12 0-12-12z"
                fill="#0b0c0e"
              />
              <circle cx="600" cy="107" r="4" fill="#273041" />
              <circle cx="599" cy="106" r="1.7" fill="#4a6486" />
              <rect
                x="152"
                y="657"
                width="896"
                height="12"
                rx="3"
                fill="#17181a"
              />
            </g>
          ) : (
            <g
              fill={dark ? "#20232c" : "#626b77"}
              opacity=".9"
              transform="translate(601 387) scale(.96)"
            >
              <path d="M0 -37c-14-1-26-14-44-2-29 20-12 78 11 94 13 9 23 0 33 0s20 11 33 0c11-9 16-21 20-32-24-11-27-43-5-55-15-23-33-10-48-5Z" />
              <path d="M-1-45c-1-17 11-31 29-34 0 19-13 33-29 34Z" />
            </g>
          )}
          <path
            fill={ref("lip")}
            stroke="#636971"
            strokeWidth=".8"
            d="M55 667H1145Q1145 692 1106 693H94Q55 692 55 667Z"
          />
          <path
            fill={ref("metal")}
            d="M55 667H1145Q1145 692 1106 693H94Q55 692 55 667Z"
          />
          <path fill="#191f28" opacity=".35" d="M509 667H691L680 676H520Z" />
          <path
            d="M519 676H681"
            stroke="white"
            strokeOpacity=".7"
            strokeWidth="1.5"
          />
        </>
      )}
    </svg>
  )
}
