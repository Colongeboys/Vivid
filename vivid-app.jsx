import { useState, useRef, useEffect } from "react";

const COLORS = {
  background: "#131313",
  surface: "#131313",
  surfaceContainer: "#201f1f",
  surfaceContainerHigh: "#2a2a2a",
  surfaceContainerLowest: "#0e0e0e",
  surfaceVariant: "#353534",
  primary: "#ffb3ad",
  primaryContainer: "#e60023",
  secondary: "#dcb8ff",
  secondaryContainer: "#7701d0",
  onSurface: "#e5e2e1",
  onSurfaceVariant: "#e8bcb8",
  outline: "#af8784",
  outlineVariant: "#5e3f3c",
};

const stories = [
  { id: 0, name: "Your Story", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlMVbdpMAHsEgiclbC9d5zvREV05RPnXN6-PHHnEb2wKgDf2Z9lqwu4VUdTJIdpG-mGqN07kvM4C9DKLMqoGPjSVe_1jAvmWrrF6dZJKVfO9jfVFzyJ4JqZpi2WD36gpQJ6uH6js70HuYNI0Nk2VNZE90pYFpJECUwyvXVRln3bTd3t08XuwjzfbCRkr1JNdimpD-DAxCNy5RiQAHQkWS25SSYBMsdbIL4KH7MboL3Kzl3yfPlFz5XLe0ixRm_UTDETcFcduQaUhQ", active: true, isYou: true },
  { id: 1, name: "alex_vfx", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB12ntHGmEFnaoSVoNfQiV8wS3x_ggukJrZ4Jc46MzgdB3yzQzVHk4V7AgcHWr4EhTNDfi_YAsjZ95-qDJyaK3AcfOif02DoJMyb9k2_7qb6DAIhhw1W9JPk_VEJkfBhWQoJk-c7ahN4NR17DaGcWQrjwTJ7__EV7_StjIeL6ELoayMU7qWQ85-v8TQ97eS10vIk5a7bl0RrNdSicSIfSiYI6JSNfN3zKQ4kORkR-ueeDwLkiQE1BdI0LyGucCAaTr2Jdxpr9LguQk", active: true },
  { id: 2, name: "mira_3d", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuvVldO0N_bsdGgigR0ADT_C0Gg6pRTHQ-axMqg9A-8eNMuynnGmCXTJCPfikpaCwYizVMrPXCuwbypa764auiXgyYWOCG6Zli8k22VJ_pe9V_rX3tpHzksAFt06kbT63O03SRpLTIAs6XEFBZCGGukCVrZQEPT5Nxb6rltnAoVoN8_JgVwsmg8NFE2po3djWLyCwbs4HPSKshQIY4P47QcRzTaFIqxcO3oNmHGVji5QSbsiBh4sHp-UQ6kNM8XE4w0MatwWdPguc", active: false, seen: true },
  { id: 3, name: "neon_flux", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUruysb_2kyAICmGZ_EVMaLvo286ffmApfE-IJcF6BNDQfoEtB59Q60yVHsbRjwEIkwlhA3DwnRtpfPtIqJwSQVRVUDetDnBdkMxRAlOFLyQVGp7prNs9rjW2pDQuCHbBca0o5SDrHnnIyPbaDA61fE-D5TPvc4TiMgh1vsgm2fbN7AT8GMT-95nFZ-Pqp5E9pdF_hb7CyB2AcPIKJVBGfHSjKNXECH1mQ-jTzMvgkQu7OssIf70HvwaxwYELZvFsmOjvst1JT22o", active: true },
  { id: 4, name: "koda_", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKvmhVMhq6zPjgbuNSbNP28Vp5kXdxAx7iRPidQqoSRUeUE80GZSP5PhSybBacDdx3rfhxffJuHS8PGws5r3KY0ckwy7HyarzAAG9Sb6PGWy5uoQu43nk2QlREOtmoVdWqnbfc6p-auenGaNL0mSqPnq1fYCxXqASGz8BGitr-Eg0sk7d4SO-yeL2BZmGsnhlzz-cDk6lQwXq-6NfQWXT9njoG7UHXKjTJoPbgVkxNx-6R1SESNZgBsck3QQfBqsMMlasSbPw_Xnc", active: true },
];

const shorts = [
  { id: 0, title: "Insane line at the local bowl! 🔥", views: "1.2M views", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNksA6ZFJwVyOxq8JdeAqwykAOWmrNvBmCIELiCF6gFrTJPeXmPojQFJS8Qia6VtgbF1g9IoOR3paLX1NeGi8uEXCiqsK-Ed35BSSBYmfUHzFdvbsnaGLhRPoGMAPYwEWljcbpEQMOhKz4_ChFG_G8jOGJSnE8Q_U7aimY5NRNTpWwm58UqY2yJO23TXAcSkVGKTgeaSHkkw9u7j4kzzXOSoqfstLGBSSF_LjlavvmrKvh2yTxhfTeSrtLg88zlngIiyq4eHCgqNE" },
  { id: 1, title: "New brush set reveal...", views: "850K views", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhR21rGZECazy0af5z_N-1BMTNKAzpeQrYW82O8sSFw7YdD-m9aLuKxv7NfvEoGLhiN0oGh2SN6e2_1hTl_1cvEgMUqnTAJ5XJ-WSp2uODgQsD4uPdBIFuSLOz1Mol8CYQbnaxKPgi06qte69pj16C9mRCZ9lWeYRVSjgWbifqDDh30tQen5G24pjhktWcwTYkQ8QLHLU_fCl3Jq3cAvt3FH9zQLdx0FpO1aOFpPEDhOvQXP8QbsXbO3DAwp0_GFtbsDqubFbdYSE" },
  { id: 2, title: "Last night was legendary!", views: "2.1M views", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtRibVKAOYirBJDgbkrOvIDTWNhfLpmaGmw6rW5GbfZYOkBedDHZRx9pqyANAakxn78N74bo7lCIbYp1mzyxM0Uo60H753n7tUAVi_JGiJ53V7lbAbf0KHWNQ4ORvTLv90vLzFXAfdI21bqPY7bxi4jrctVBsu9c5cp_ffP4Pm9vpGP5OsEiIRVZHtKqPmIzXBFRB7eIhaC9tn8mAA_Ps_dav61qmPpOMAlU6Kluap3ls01rSaoXv8FnyxjMqLBM6I-mlKZkQHJSQ" },
];

const videos = [
  {
    id: 0,
    title: "Mastering Unreal Engine 5.4: Lighting and Volumetrics Tutorial",
    channel: "Digital Alchemy",
    views: "124K views",
    time: "2 hours ago",
    duration: "12:45",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbYjBNKBjUdbEwl4E1vNwIE0NDpyUFheA5JLGmyW_iIW3NU92Voa6FYvrT_qCC7HCCoe5CVHvqwCwHrzuGwGcCs3CtysFPveF2KQzsAexaQx1KuWE_R_uUXhKEWjs6Zd_WUQChBdEnzrRINd52CwlvYYn1PFbGwcQ2bC8p3gm0sPhG8C1l62xtA_uYPrGV9kQjwOjSRR_S16BYNSm543CweR3AxJ9BiLO0m9wUo70dv29xs5Ffs7xg6au8q5TMqRuqKhRdACAOZtE",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJVIOEuAzsZgEOVSH714XsrjM-9hzL4iqenmjfwUbOOtRvfuWdlcsOaenqIW7ZIOhua2fH-Y003o4RFbUqUH-V-PXdfwdnXJf67Q55ZoNHNtHRKChkiwMJo8uFfkn-Eh0J0hEZ6rBsqyq4Hdzet_XAWEnvzT58p5OCW8rfrie3WAixwpYrZpfoMdvKPi02trkrYRf0_tEAA_o-WDgobDXF0NKxhtZwUOThOQAvfNsRqtwn2RL50KJCOZqbDj4LDP7EZjofvI_Nrmc",
  },
  {
    id: 1,
    title: "Building the Ultimate Creator Desk Setup for 2024",
    channel: "TechVibe",
    views: "450K views",
    time: "1 day ago",
    duration: "08:22",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh-5fdHJciY6N-vWzHd4k_585nR0eQZyH7Z3LVfhd61KODNFwF3FK-OWPu2gicDEn9CzzbGOpgVbIIJKOBJbX-fbIkyoTZOvpthsryA5w2HKzf6G9ui6mOVsDcHtW7gPZjQquExAM26XDWjQHBpbFk7pB0UH3IfDY5YfFpFxhn6E9pGQBYbC1DDrsUxVmJf4SIivAw4EqP-lQhFi6ghY7x_7n82cbzivCs9p1IiPo6u82W9VKZin8em8-IyKYFCW79iATAiTeEvG0",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2bUiVG-797SMzVnJRrmYpqpFHosHt8xau7kb_AFIY5P8thZQQ-tBeKuayHGdeZQNxgQQDiT3oUUnG1JvcVBCgFw5kWRQKNZnhn0TH2xqUNftMK_pGqpPvUaK3mvsC4auHmxzEYKmJW_WdL6P7jvobI_587Ry4gb9WABTHeH78tP0YjRQfIR0g6tvIls9HEYB1WIhWU0k18f4ffzOgaou_E8wfjC8lmIVkf78KbFItDrpKH_UI72smtKvoXMj5yR3KUBygUls1STI",
  },
];

const feedPosts = [
  {
    id: 0,
    user: "urban_explorer",
    location: "Berlin, Germany",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPX6MU0qemZ2g_XPA90bTgZEsJNWwSmEtHnYwaXse48HNiBwciXMiLFyw6m7sL0BjdSt5YSpCQAKAnfRGT6eM7J34GsxUw7E0L0W7zegnnVhgVht-1uNDYXa6wro_U3U7E9Dyq-WEgu3DwkMssp3vizgHWg3giMdguf89R6NgVI69Gakkz-al-Tf1Dov4JPCRa6JcCShGy2HX7XxA2wvNFYga8JLK2eoW4j3B3M5if3mi2MwH2OESJoxJfcALs_4JL_ASgnPj36e0",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9pq0v6mPN5bC3LUmppN8cpHsOzjETBuyeH-2gqU9xPf3v8-125sHRyScivZ58VNw0Dle7fO_d9hYZHuIJeYF3Y06GJiQB-eKVaAdeQuJmr____4qIZ4wnsatSXWE0xAvv8BD0MeGyYtjgvFVjcQ2iZlrYxHAKQW9voxgeIYT6wi_MGU9Nujgp-rm4-hEMgqi6iB72rLNkSm3TeD3SwC203nIADyPPfnwLPf8OpXyaqwQqyHFa9vMQzlgeMTErWGlCjUxWJPrsXhc",
    likes: 4281,
    caption: "Symmetry in the city. Every corner tells a different story. #berlin #architecture #vivid",
    comments: 84,
    liked: false,
    bookmarked: false,
    aspect: "square",
  },
  {
    id: 1,
    user: "studio_vibes",
    location: "Los Angeles",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCT_n36CAQJJxFY813ZtQj5IrUUbJbh3VH12PgBanEoZtVIdlC_mJWlcpN4LgNXGhJ0HzKi5Bzfc1Ri1KkvBgOwn8SKOghF5puhrDwTpyEVhUpxW0pRo0-byZD6F0Dcnuxcks4JkscfGf0Jz3bSqOEARZnT1jQQHtOfm3egXqGTYDvCYMgfLrJyIES79cJH-ywnUeIopm8gPN8KR-gN0pDqIWVfNmrL47-HdMf-iE0q-WJVAInTrs3IS1aQyUJjYjrhLlu1HF5pjQY",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWIeA1pGsu29jM2voyWy87JFsGkiuEMIc83pVOLF0peX-IF43am1E1j5q7jgT0e6CuAyptXUap7Mrukao04qJ29RmhLv7G1aFODbMr3xBtkbNcjtAeHNnrvWbN6bETT3mdkLtpQvgFYivCqQkXRlEaWRUOuPksS68jTN_FHYKaGgR3XIGU8-ta5IGGxC9cJrZtvFXH6kKWZfroCJ0cyl1xoFjJhr5_y_ToIOe6CqB2aomyAseXrxlbE7TPkJgikwgMuiQgbgifBmY",
    likes: 12502,
    caption: "Session 04 was something else. Coming soon. 🎹✨",
    comments: 1200,
    liked: true,
    bookmarked: false,
    aspect: "portrait",
  },
];

// --- Icon components (Material Symbols via span, inline SVG fallbacks) ---
const Icon = ({ name, filled = false, className = "", style = {} }) => (
  <span
    className={`material-symbols-outlined select-none ${className}`}
    style={{
      fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
      ...style,
    }}
  >
    {name}
  </span>
);

// ===================== STORY RING =====================
function StoryRing({ active, seen, isYou, children }) {
  if (isYou) {
    return (
      <div
        style={{
          padding: 2,
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #e60023, #7701d0)",
        }}
      >
        {children}
      </div>
    );
  }
  if (!active || seen) {
    return (
      <div style={{ padding: 2, borderRadius: "9999px", background: "#3a3a3a" }}>
        {children}
      </div>
    );
  }
  return (
    <div
      style={{
        padding: 2,
        borderRadius: "9999px",
        background: "linear-gradient(135deg, #e60023, #7701d0)",
      }}
    >
      {children}
    </div>
  );
}

// ===================== NAV TAB =====================
function NavTab({ icon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        background: "none",
        border: "none",
        cursor: "pointer",
        color: active ? "#fff" : "#71717a",
        position: "relative",
        padding: "6px 10px",
        transition: "color 0.15s",
        minWidth: 48,
      }}
    >
      <Icon
        name={icon}
        filled={active}
        style={{
          fontSize: label === "Create" ? 32 : 24,
          color: label === "Create" ? "#dcb8ff" : active ? "#fff" : "#71717a",
          transition: "color 0.15s",
        }}
      />
      <span
        style={{
          fontFamily: "Epilogue, sans-serif",
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      {badge && (
        <span
          style={{
            position: "absolute",
            top: 4,
            right: 8,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#e60023",
            border: "1.5px solid #131313",
          }}
        />
      )}
    </button>
  );
}

// ===================== FEED POST =====================
function FeedPost({ post, onLike, onBookmark }) {
  const [imgHover, setImgHover] = useState(false);
  return (
    <div style={{ background: COLORS.background, marginBottom: 8 }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px 10px 16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src={post.avatar}
            alt={post.user}
            style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover", border: "1px solid rgba(255,255,255,0.1)" }}
          />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{post.user}</div>
            <div style={{ fontSize: 10, color: "#71717a" }}>{post.location}</div>
          </div>
        </div>
        <Icon name="more_vert" style={{ color: "#71717a", fontSize: 20, cursor: "pointer" }} />
      </div>

      {/* Image */}
      <div
        style={{
          width: "100%",
          aspectRatio: post.aspect === "square" ? "1/1" : "4/5",
          overflow: "hidden",
          position: "relative",
          cursor: "pointer",
        }}
        onMouseEnter={() => setImgHover(true)}
        onMouseLeave={() => setImgHover(false)}
        onDoubleClick={() => onLike(post.id)}
      >
        <img
          src={post.img}
          alt={post.caption}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: imgHover ? "scale(1.04)" : "scale(1)",
          }}
        />
        {/* Double tap heart */}
      </div>

      {/* Actions */}
      <div style={{ padding: "12px 16px 4px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <button
              onClick={() => onLike(post.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                display: "flex",
                alignItems: "center",
                transition: "transform 0.15s",
              }}
            >
              <Icon
                name="favorite"
                filled={post.liked}
                style={{
                  fontSize: 26,
                  color: post.liked ? "#e60023" : "#fff",
                  transition: "color 0.2s, transform 0.15s",
                  transform: post.liked ? "scale(1.2)" : "scale(1)",
                }}
              />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <Icon name="chat_bubble" style={{ fontSize: 24, color: "#fff" }} />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <Icon name="share" style={{ fontSize: 24, color: "#fff" }} />
            </button>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <Icon name="schedule" style={{ fontSize: 22, color: "#fff", cursor: "pointer" }} />
            <button
              onClick={() => onBookmark(post.id)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <Icon
                name="bookmark"
                filled={post.bookmarked}
                style={{
                  fontSize: 24,
                  color: post.bookmarked ? "#dcb8ff" : "#fff",
                  transition: "color 0.2s",
                }}
              />
            </button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>
            {post.likes.toLocaleString()} likes
          </div>
          <div style={{ fontSize: 13, color: "#d4d4d4", lineHeight: 1.4 }}>
            <span style={{ fontWeight: 700, color: "#fff" }}>{post.user}</span>{" "}
            {post.caption}
          </div>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontSize: 12,
              color: "#71717a",
              textAlign: "left",
              marginTop: 2,
            }}
          >
            View all {post.comments.toLocaleString()} comments
          </button>
        </div>
      </div>
    </div>
  );
}

// ===================== VIDEO CARD =====================
function VideoCard({ video }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{ cursor: "pointer", marginBottom: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          borderRadius: 12,
          overflow: "hidden",
          marginBottom: 10,
          background: COLORS.surfaceContainerHigh,
        }}
      >
        <img
          src={video.img}
          alt={video.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        {/* Overlay on hover */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="play_circle" style={{ color: "#fff", fontSize: 56 }} />
        </div>
        {/* Watch later */}
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            background: "rgba(0,0,0,0.6)",
            borderRadius: "50%",
            padding: 4,
            display: "flex",
          }}
        >
          <Icon name="schedule" style={{ color: "#fff", fontSize: 16 }} />
        </div>
        {/* Duration */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            background: "rgba(0,0,0,0.85)",
            borderRadius: 4,
            padding: "2px 6px",
            fontSize: 10,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "0.08em",
          }}
        >
          {video.duration}
        </div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <img
          src={video.avatar}
          alt={video.channel}
          style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
        />
        <div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: hovered ? "#e60023" : "#fff",
              lineHeight: 1.3,
              transition: "color 0.2s",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {video.title}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
            <span style={{ fontSize: 12, color: "#71717a" }}>{video.channel}</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3f3f46" }} />
            <span style={{ fontSize: 12, color: "#71717a" }}>{video.views}</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3f3f46" }} />
            <span style={{ fontSize: 12, color: "#71717a" }}>{video.time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================== SHORT CARD =====================
function ShortCard({ short }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        flexShrink: 0,
        width: 150,
        aspectRatio: "9/16",
        borderRadius: 12,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={short.img}
        alt={short.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "brightness(0.7)",
          transition: "transform 0.5s",
          transform: hovered ? "scale(1.07)" : "scale(1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 10,
          right: 10,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textShadow: "0 1px 4px rgba(0,0,0,0.8)",
          }}
        >
          {short.title}
        </div>
        <div style={{ fontSize: 10, color: "#d4d4d4", marginTop: 2 }}>{short.views}</div>
      </div>
      {hovered && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.2)",
          }}
        >
          <Icon name="play_circle" style={{ color: "rgba(255,255,255,0.85)", fontSize: 44 }} />
        </div>
      )}
    </div>
  );
}

// ===================== MAIN APP =====================
export default function VividApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [posts, setPosts] = useState(feedPosts);
  const [storyList, setStoryList] = useState(stories);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  }

  function handleBookmark(id) {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, bookmarked: !p.bookmarked } : p))
    );
  }

  function handleStoryClick(id) {
    setStoryList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, seen: true } : s))
    );
  }

  return (
    <div
      style={{
        background: COLORS.background,
        minHeight: "100vh",
        maxWidth: 480,
        margin: "0 auto",
        position: "relative",
        fontFamily: "'Be Vietnam Pro', sans-serif",
        color: COLORS.onSurface,
        overflowX: "hidden",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@400;600;700;800;900&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-weight: normal; font-style: normal; line-height: 1; letter-spacing: normal; text-transform: none; display: inline-block; white-space: nowrap; word-wrap: normal; direction: ltr; -webkit-font-feature-settings: 'liga'; -webkit-font-smoothing: antialiased; user-select: none; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
        body { -ms-overflow-style: none; scrollbar-width: none; }
        button:focus { outline: none; }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heartPop { 0% { transform: scale(1); } 40% { transform: scale(1.4); } 70% { transform: scale(0.9); } 100% { transform: scale(1); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* HEADER */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 480,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          height: 56,
          background: "rgba(18,18,18,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}
          >
            <Icon name="menu" style={{ color: "#fff", fontSize: 24 }} />
          </button>
          <span
            style={{
              fontFamily: "Epilogue, sans-serif",
              fontSize: 24,
              fontWeight: 900,
              color: "#E60023",
              fontStyle: "italic",
              letterSpacing: "-0.04em",
            }}
          >
            VIVID
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <button
            onClick={() => setSearchOpen((v) => !v)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}
          >
            <Icon name="search" style={{ color: searchOpen ? "#e60023" : "#fff", fontSize: 24, transition: "color 0.2s" }} />
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
            <Icon name="notifications" style={{ color: "#fff", fontSize: 24 }} />
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
            <Icon name="send" style={{ color: "#e60023", fontSize: 24 }} />
          </button>
        </div>
      </header>

      {/* SEARCH BAR */}
      {searchOpen && (
        <div
          style={{
            position: "fixed",
            top: 56,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: 480,
            zIndex: 99,
            padding: "10px 16px",
            background: "rgba(18,18,18,0.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            animation: "fadeInDown 0.2s ease",
          }}
        >
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search VIVID..."
            style={{
              width: "100%",
              background: COLORS.surfaceContainerHigh,
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 24,
              padding: "8px 18px",
              color: "#fff",
              fontSize: 14,
              fontFamily: "'Be Vietnam Pro', sans-serif",
              outline: "none",
            }}
          />
        </div>
      )}

      {/* MAIN CONTENT */}
      <main
        style={{
          marginTop: 56,
          paddingBottom: 80,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {/* STORIES */}
        <section
          style={{
            padding: "14px 0",
            display: "flex",
            gap: 16,
            overflowX: "auto",
            paddingLeft: 16,
            paddingRight: 16,
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {storyList.map((s) => (
            <button
              key={s.id}
              onClick={() => handleStoryClick(s.id)}
              style={{
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <StoryRing active={s.active} seen={s.seen} isYou={s.isYou}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    border: "2px solid #131313",
                    overflow: "hidden",
                    filter: s.seen ? "grayscale(100%)" : "none",
                    transition: "filter 0.3s",
                  }}
                >
                  <img
                    src={s.img}
                    alt={s.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </StoryRing>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: s.seen ? "#52525b" : s.isYou ? "#fff" : COLORS.onSurfaceVariant,
                  textTransform: "none",
                  maxWidth: 64,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {s.name}
              </span>
            </button>
          ))}
        </section>

        {/* SHORTS */}
        <section style={{ padding: "20px 0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              paddingLeft: 16,
              paddingRight: 16,
              marginBottom: 14,
            }}
          >
            <Icon name="bolt" filled style={{ color: "#e60023", fontSize: 22 }} />
            <span
              style={{
                fontFamily: "Epilogue, sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              Shorts
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              overflowX: "auto",
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            {shorts.map((s) => (
              <ShortCard key={s.id} short={s} />
            ))}
          </div>
        </section>

        {/* RECOMMENDED */}
        <section
          style={{
            padding: "20px 0",
            background: COLORS.surfaceContainerLowest,
          }}
        >
          <div
            style={{
              paddingLeft: 16,
              paddingRight: 16,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: "Epilogue, sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              Recommended for You
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>

        {/* FEED */}
        <section style={{ padding: "20px 0 0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingLeft: 16,
              paddingRight: 16,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: "Epilogue, sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              Latest from Feed
            </span>
            <Icon name="grid_view" style={{ color: "#71717a", fontSize: 22, cursor: "pointer" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {posts.map((p) => (
              <FeedPost key={p.id} post={p} onLike={handleLike} onBookmark={handleBookmark} />
            ))}
          </div>
        </section>
      </main>

      {/* BOTTOM NAV */}
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 480,
          zIndex: 100,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "8px 8px 12px",
          background: "rgba(18,18,18,0.9)",
          backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <NavTab icon="home" label="Home" active={activeTab === "home"} onClick={() => setActiveTab("home")} />
        <NavTab icon="bolt" label="Shorts" active={activeTab === "shorts"} onClick={() => setActiveTab("shorts")} />
        <NavTab icon="add_circle" label="Create" active={activeTab === "create"} onClick={() => setActiveTab("create")} />
        <NavTab icon="mail" label="Inbox" active={activeTab === "inbox"} badge onClick={() => setActiveTab("inbox")} />
        <NavTab icon="video_library" label="Library" active={activeTab === "library"} onClick={() => setActiveTab("library")} />
      </nav>
    </div>
  );
}
