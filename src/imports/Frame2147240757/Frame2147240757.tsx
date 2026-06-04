import imgVehicle1 from "./effaa6382b3248a91cd2ad792c850d10c82661d5.png";
import imgVehicle2 from "./002b4a0eb8d670c5095c4466790d2ac169798889.png";
import imgVehicle3 from "./2b01de36b9c5c8850ddf81fa791f3f9cffbfa84d.png";
import imgVehicle4 from "./b8b827324bb916ad63f50bbf992b9c51b7772f7a.png";
import imgVehicle5 from "./a8833f94fcd1553405d318f10efbfb3d279182b6.png";
import imgAvatar from "./3d2f716baa585f0a0eaedcf9fe1235868ac32c54.png";

const CTA_GRADIENT =
  "linear-gradient(91.3053deg, rgb(127, 106, 242) 0%, rgb(93, 56, 242) 50%, rgb(70, 0, 242) 100%)";
const OVERLAY_GRADIENT =
  "linear-gradient(167.218deg, rgba(127, 106, 242, 0.35) 0%, rgba(255, 255, 255, 0) 72%)";

type VehicleRow = {
  image: string;
  title: string;
  vin: string;
  stock: string;
  status: string;
  statusColor: string;
  price: string;
  days: number;
  progress: number;
  progressColor: string;
  isNew?: boolean;
};

const VEHICLES: VehicleRow[] = [
  {
    image: imgVehicle1,
    title: "2024 BMW X5 xDrive40i",
    vin: "5UXCR6C04R9T12345",
    stock: "STK-10482",
    status: "Available",
    statusColor: "#027a48",
    price: "$68,450",
    days: 12,
    progress: 78,
    progressColor: "#027a48",
    isNew: true,
  },
  {
    image: imgVehicle2,
    title: "2023 Mercedes-Benz GLE 350",
    vin: "4JGFB4KB3PA987654",
    stock: "STK-10391",
    status: "In Transit",
    statusColor: "#f1a504",
    price: "$59,200",
    days: 24,
    progress: 45,
    progressColor: "#f1a504",
  },
  {
    image: imgVehicle3,
    title: "2024 Audi Q7 Premium Plus",
    vin: "WA1LXBF74RD456789",
    stock: "STK-10503",
    status: "Available",
    statusColor: "#027a48",
    price: "$72,890",
    days: 8,
    progress: 92,
    progressColor: "#027a48",
    isNew: true,
  },
  {
    image: imgVehicle4,
    title: "2022 Lexus RX 350 F Sport",
    vin: "2T2HZMDA8NC321098",
    stock: "STK-10217",
    status: "Needs Attention",
    statusColor: "#d13313",
    price: "$48,750",
    days: 41,
    progress: 22,
    progressColor: "#d13313",
  },
  {
    image: imgVehicle5,
    title: "2023 Porsche Cayenne Base",
    vin: "WP1AA2A59PDA76543",
    stock: "STK-10456",
    status: "Available",
    statusColor: "#027a48",
    price: "$81,300",
    days: 15,
    progress: 65,
    progressColor: "#027a48",
  },
];

const HEADERS = [
  "",
  "Vehicle",
  "Status",
  "Price",
  "Days",
  "Match",
  "Agent",
  "",
];

function Checkbox() {
  return (
    <div data-name="checkbox-container" className="flex size-[20px] items-center justify-center">
      <div className="size-[16px] rounded-[4px] border border-[rgba(0,0,0,0.2)] bg-white" />
    </div>
  );
}

function TableRow({ vehicle }: { vehicle: VehicleRow }) {
  return (
    <div data-name="Row" className="flex w-full border-t border-[rgba(0,0,0,0.06)] bg-white">
      <div data-name="Cell #0" className="flex w-[48px] shrink-0 items-center justify-center">
        <div className="p-3">
          <Checkbox />
        </div>
      </div>
      <div data-name="Cell #1" className="flex min-w-[320px] flex-1 items-center">
        <div className="flex gap-3 p-3">
          <img
            src={vehicle.image}
            alt={vehicle.title}
            className="size-[56px] shrink-0 rounded-[6px] object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[14px] font-semibold text-[rgba(0,0,0,0.9)]">{vehicle.title}</p>
              {vehicle.isNew && (
                <span className="rounded bg-[#9328ff] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  NEW
                </span>
              )}
            </div>
            <p className="text-[12px] text-[rgba(0,0,0,0.5)]">VIN: {vehicle.vin}</p>
            <p className="text-[12px] text-[rgba(0,0,0,0.5)]">Stock: {vehicle.stock}</p>
          </div>
        </div>
      </div>
      <div data-name="Cell #2" className="flex w-[120px] items-center p-3">
        <span
          className="rounded px-2 py-1 text-[10px] font-semibold text-white"
          style={{ backgroundColor: vehicle.statusColor }}
        >
          {vehicle.status}
        </span>
      </div>
      <div data-name="Cell #3" className="flex w-[100px] items-center p-3">
        <p className="font-semibold text-[rgba(0,0,0,0.8)]">{vehicle.price}</p>
      </div>
      <div data-name="Cell #4" className="flex w-[80px] items-center p-3">
        <div className="flex items-center gap-1">
          <span className="text-[14px] font-medium">{vehicle.days}</span>
          <span className="text-[12px] text-[rgba(0,0,0,0.5)]">days</span>
        </div>
      </div>
      <div data-name="Cell #5" className="flex w-[140px] items-center p-3">
        <div className="w-full">
          <div className="mb-1 h-[6px] w-full overflow-hidden rounded bg-[#f0f0f0]">
            <div
              className="h-full rounded"
              style={{ width: `${vehicle.progress}%`, backgroundColor: vehicle.progressColor }}
            />
          </div>
          <span className="text-[12px] text-[rgba(0,0,0,0.5)]">{vehicle.progress}% match</span>
        </div>
      </div>
      <div data-name="Cell #6" className="flex w-[80px] items-center p-3">
        <img src={imgAvatar} alt="Agent" className="size-[32px] rounded-[100px] object-cover" />
      </div>
      <div data-name="Cell #7" className="flex w-[48px] items-center justify-center p-3">
        <span data-name="more_vert" className="cursor-pointer text-[20px] text-[#8F8F8F]">
          ⋮
        </span>
      </div>
    </div>
  );
}

export default function Frame2147240757() {
  return (
    <div className="relative isolate flex size-full flex-col content-stretch items-center bg-white">

      <div className="flex size-full min-h-0">
        <aside className="flex w-[64px] shrink-0 flex-col items-center gap-4 border-r border-[rgba(0,0,0,0.08)] bg-[#fafafa] py-4">
          {["⌂", "◫", "◎", "⚙"].map((icon, i) => (
            <div
              key={icon}
              className={`flex size-10 items-center justify-center rounded-lg text-lg ${
                i === 0 ? "bg-[#4600f2] text-white" : "text-[#666]"
              }`}
            >
              {icon}
            </div>
          ))}
        </aside>

        <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] px-6 py-4">
            <div>
              <h1 className="text-[22px] font-semibold text-[rgba(0,0,0,0.9)]">Inventory</h1>
              <p className="text-[13px] text-[rgba(0,0,0,0.5)]">Vehicle matching dashboard</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg border border-[rgba(0,0,0,0.1)] px-4 py-2 text-[13px] font-medium"
              >
                Export
              </button>
              <button
                type="button"
                className="rounded-lg bg-[#4600f2] px-4 py-2 text-[13px] font-medium text-white"
              >
                Add Vehicle
              </button>
            </div>
          </header>

          <div className="grid gap-4 px-6 py-4 md:grid-cols-3">
            <div className="bg-white flex h-[136px] min-h-[140px] items-center gap-[24px] rounded-xl border border-[rgba(0,0,0,0.08)] p-4 shadow-sm">
              <div data-name="Chart-container" className="relative flex shrink-0 items-center justify-center">
                <div
                  data-name="Donut Chart"
                  className="relative flex size-[84px] items-center justify-center"
                >
                  <svg viewBox="0 0 84 84" className="size-[84px] -rotate-90">
                    <circle cx="42" cy="42" r="32" fill="none" stroke="#f0f0f0" strokeWidth="12" />
                    <circle
                      cx="42"
                      cy="42"
                      r="32"
                      fill="none"
                      stroke="#4600f2"
                      strokeWidth="12"
                      strokeDasharray="140 60"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r="32"
                      fill="none"
                      stroke="#9328ff"
                      strokeWidth="12"
                      strokeDasharray="40 160"
                      strokeDashoffset="-140"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] text-[rgba(0,0,0,0.5)]">Total</span>
                  <span className="text-[18px] font-semibold">248</span>
                </div>
              </div>
              <div className="flex flex-col gap-[12px] items-start">
                {[
                  { label: "Available", color: "#4600f2", count: 142 },
                  { label: "In Transit", color: "#9328ff", count: 58 },
                  { label: "Sold", color: "#e0e0e0", count: 48 },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-[12px]">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[13px] text-[rgba(0,0,0,0.7)]">{item.label}</span>
                    <span className="text-[13px] font-semibold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {[
              { label: "Smart Matches", value: "86%", sub: "↑ 12% this week" },
              { label: "Avg. Days on Lot", value: "18", sub: "↓ 3 days" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center rounded-xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm"
              >
                <span className="text-[13px] text-[rgba(0,0,0,0.5)]">{stat.label}</span>
                <span className="mt-1 text-[28px] font-semibold">{stat.value}</span>
                <span className="mt-1 text-[12px] text-[#027a48]">{stat.sub}</span>
              </div>
            ))}
          </div>

          <div className="min-h-0 flex-1 px-6 pb-6">
            <div data-name="Table" className="flex h-full flex-col overflow-hidden rounded-xl border border-[rgba(0,0,0,0.08)] bg-white">
              <div className="flex items-center justify-between border-b border-[rgba(0,0,0,0.08)] px-4 py-3">
                <h2 className="text-[15px] font-semibold">Vehicle Inventory</h2>
                <input
                  type="search"
                  placeholder="Search vehicles..."
                  className="rounded-lg border border-[rgba(0,0,0,0.1)] bg-[#f7f7f7] px-3 py-1.5 text-[13px] outline-none"
                />
              </div>

              <div data-name="content-container" className="relative min-h-0 flex-1 overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0 z-[5]"
                  style={{ background: OVERLAY_GRADIENT, opacity: 1 }}
                />
                <div data-name="Row Header" className="flex w-full bg-[#f7f7f7]">
                  {HEADERS.map((header, i) => (
                    <div
                      key={header + i}
                      data-name={`Header Cell #${i}`}
                      className={`flex items-center border-r border-[rgba(0,0,0,0.06)] ${
                        i === 0 ? "w-[48px] justify-center" : i === 1 ? "min-w-[320px] flex-1" : "flex-1"
                      }`}
                    >
                      <div className="p-3 text-[12px] font-semibold text-[rgba(0,0,0,0.7)]">
                        {header}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden">
                  {VEHICLES.map((vehicle) => (
                    <TableRow key={vehicle.stock} vehicle={vehicle} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div
        className="fixed bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full px-6 py-3 text-white shadow-lg"
        style={{ background: CTA_GRADIENT }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
          <circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
          />
          <circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="25 50"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-[14px] font-semibold whitespace-nowrap">Applying Smart Match</span>
      </div>
    </div>
  );
}
