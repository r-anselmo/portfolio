/* @ds-bundle: {"format":3,"namespace":"RodrigoAnselmoDesignSystem_df04b1","components":[{"name":"AccentLine","sourcePath":"components/core/AccentLine.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Quote","sourcePath":"components/editorial/Quote.jsx"},{"name":"PostCard","sourcePath":"components/social/PostCard.jsx"}],"sourceHashes":{"components/core/AccentLine.jsx":"3c14772d54f6","components/core/Button.jsx":"264a9ff2a841","components/core/Card.jsx":"8e07cf14b115","components/core/Eyebrow.jsx":"7f61ca6a10e9","components/core/Tag.jsx":"267ae57a0a80","components/editorial/Quote.jsx":"cd9c21fb4cb7","components/social/PostCard.jsx":"abc46c969591","ui_kits/portfolio/About.jsx":"be194ae8aeb2","ui_kits/portfolio/CaseStudy.jsx":"2bbcce58ad97","ui_kits/portfolio/Contact.jsx":"c86ff4f49f5c","ui_kits/portfolio/Hero.jsx":"7397b03ad00c","ui_kits/portfolio/Nav.jsx":"033a349906e9","ui_kits/portfolio/Work.jsx":"7d9d76d1eb3e","ui_kits/social/Feed.jsx":"a69c1bc70e1d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RodrigoAnselmoDesignSystem_df04b1 = window.RodrigoAnselmoDesignSystem_df04b1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/AccentLine.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccentLine — the recurring structural motif. A thin blood line,
 * 1.5px digital / 2px social. Separates, introduces, or marks an end.
 * Structural, never decorative. Max once per visible section.
 */
function AccentLine({
  orientation = 'horizontal',
  length,
  weight = '1.5px',
  style,
  ...rest
}) {
  const isH = orientation === 'horizontal';
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: 'block',
      background: 'var(--color-blood)',
      width: isH ? length || '64px' : weight,
      height: isH ? weight : length || '100%',
      flex: 'none',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { AccentLine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/AccentLine.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the brand's primary action element.
 * Three variants. Zero border-radius. DM Sans 500, allcaps, tracked.
 * Never two Primary buttons in the same composition.
 */
function Button({
  variant = 'primary',
  size = 'md',
  href,
  disabled = false,
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-sm)',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-medium)',
    fontSize: size === 'sm' ? '12px' : '14px',
    letterSpacing: 'var(--tracking-button)',
    textTransform: 'uppercase',
    lineHeight: 1,
    padding: size === 'sm' ? '8px 16px' : '12px 24px',
    border: 'none',
    borderRadius: 'var(--radius)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    transition: 'background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)',
    opacity: disabled ? 0.4 : 1,
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--color-blood)',
      color: 'var(--color-cream)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--color-navy)',
      border: '1px solid var(--color-navy)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-blood)',
      padding: size === 'sm' ? '8px 4px' : '12px 4px'
    }
  };
  const hoverHandlers = disabled ? {} : {
    onMouseEnter: e => {
      if (variant === 'primary') e.currentTarget.style.background = 'var(--color-blood-hover)';
      if (variant === 'secondary') {
        e.currentTarget.style.background = 'var(--color-cream)';
      }
      if (variant === 'ghost') e.currentTarget.style.textDecoration = 'underline';
    },
    onMouseLeave: e => {
      if (variant === 'primary') e.currentTarget.style.background = 'var(--color-blood)';
      if (variant === 'secondary') e.currentTarget.style.background = 'transparent';
      if (variant === 'ghost') e.currentTarget.style.textDecoration = 'none';
    }
  };
  const Tag = href ? 'a' : 'button';
  const tagProps = href ? {
    href
  } : {
    disabled
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({}, tagProps, hoverHandlers, {
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — content container. Border-radius 0 always. 32px padding.
 *  - default:  cream-light surface, subtle border
 *  - dark:     navy surface, cream text, no border
 *  - featured: cream surface, 2px blood top edge only
 */
function Card({
  variant = 'default',
  children,
  style,
  ...rest
}) {
  const base = {
    padding: 'var(--space-xl)',
    /* 40px ~ spec 32px; use 32 explicitly below */
    borderRadius: 'var(--radius)',
    fontFamily: 'var(--font-body)'
  };
  const variants = {
    default: {
      padding: '32px',
      background: 'var(--color-cream-light)',
      color: 'var(--color-navy)',
      border: '1px solid var(--color-border)'
    },
    dark: {
      padding: '32px',
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      border: 'none'
    },
    featured: {
      padding: '32px',
      background: 'var(--color-cream)',
      color: 'var(--color-navy)',
      borderTop: '2px solid var(--color-blood)'
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — an allcaps label above a heading, optionally preceded by
 * a short accent line. The standard section-opener device.
 */
function Eyebrow({
  children,
  line = true,
  onDark = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--text-label-size)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: onDark ? 'var(--color-cream)' : 'var(--color-text-muted)',
      ...style
    }
  }, rest), line && /*#__PURE__*/React.createElement(__ds_scope.AccentLine, {
    length: "28px"
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag / Label — small allcaps categorical marker.
 * DM Sans 500, 0.16em tracking, zero radius.
 */
function Tag({
  variant = 'navy',
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-block',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-medium)',
    fontSize: '10px',
    letterSpacing: 'var(--tracking-label)',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    padding: '4px 10px',
    borderRadius: 'var(--radius)',
    whiteSpace: 'nowrap'
  };
  const variants = {
    navy: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)'
    },
    blood: {
      background: 'var(--color-blood)',
      color: 'var(--color-cream)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--color-navy)',
      border: '1px solid var(--color-navy)',
      padding: '3px 9px'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Quote — editorial accent. Cormorant Garamond Italic, the moment the
 * voice slows down. Bordered on the left by a vertical accent line.
 */
function Quote({
  children,
  cite,
  onDark = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      paddingLeft: 'var(--space-lg)',
      borderLeft: '2px solid var(--color-blood)',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 'var(--weight-body)',
      fontSize: 'var(--text-quote-size)',
      lineHeight: 'var(--text-quote-lh)',
      color: onDark ? 'var(--color-cream)' : 'var(--color-navy)'
    }
  }, children), cite && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 'var(--space-md)',
      paddingLeft: 'var(--space-lg)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--text-label-size)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: onDark ? 'var(--color-cream)' : 'var(--color-text-muted)'
    }
  }, cite));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Quote.jsx", error: String((e && e.message) || e) }); }

// components/social/PostCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PostCard — Instagram / social post template (square 1:1 by design,
 * but scales to any size you set). Three modes per the social spec.
 * One headline. One idea. Generous space. Space communicates confidence.
 */
function PostCard({
  mode = 'navy',
  label,
  headline,
  subhead,
  handle = '@rodrigoanselmo',
  style,
  ...rest
}) {
  const modes = {
    navy: {
      bg: 'var(--color-navy)',
      head: 'var(--color-cream)',
      label: 'var(--color-blood)',
      sub: 'var(--color-cream)',
      handle: 'var(--color-cream)'
    },
    blood: {
      bg: 'var(--color-blood)',
      head: 'var(--color-cream)',
      label: 'var(--color-cream-light)',
      sub: 'var(--color-cream-light)',
      handle: 'var(--color-cream-light)'
    },
    cream: {
      bg: 'var(--color-cream)',
      head: 'var(--color-navy)',
      label: 'var(--color-blood)',
      sub: 'var(--color-navy)',
      handle: 'var(--color-navy)'
    }
  };
  const m = modes[mode];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      containerType: 'inline-size',
      aspectRatio: '1 / 1',
      background: m.bg,
      padding: '10%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-body)',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      fontSize: '13px',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: m.label
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '24px',
      height: '2px',
      background: m.label,
      display: 'inline-block'
    }
  }), label)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'clamp(32px, 8cqw, 64px)',
      lineHeight: 1.02,
      color: m.head,
      textWrap: 'balance'
    }
  }, headline), subhead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semi)',
      fontSize: 'clamp(18px, 4cqw, 30px)',
      lineHeight: 1.2,
      color: m.sub,
      opacity: 0.92,
      maxWidth: '90%'
    }
  }, subhead)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '12px',
      fontWeight: 'var(--weight-body)',
      letterSpacing: '0.04em',
      color: m.handle,
      opacity: 0.4
    }
  }, handle));
}
Object.assign(__ds_scope, { PostCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/social/PostCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/About.jsx
try { (() => {
// About — the story, navy negative block + editorial quote.
const DS_ABOUT = window.RodrigoAnselmoDesignSystem_df04b1;
function About() {
  const {
    Eyebrow,
    Quote
  } = DS_ABOUT;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      padding: 'clamp(56px, 9vw, 96px) clamp(24px, 8vw, 80px)',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 6fr)',
      gap: 'clamp(40px, 6vw, 80px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    onDark: true
  }, "Story \xB7 O fio"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(32px, 5vw, 52px)',
      lineHeight: 1.05,
      margin: 0,
      maxWidth: '14ch'
    }
  }, "Fui advogado. Virei designer."), /*#__PURE__*/React.createElement(Quote, {
    onDark: true
  }, "A forma\xE7\xE3o em direito \xE9 minha maior vantagem \u2014 aprendi a mediar conflitos antes de aprender a criar telas.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      maxWidth: '60ch',
      alignSelf: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '18px',
      lineHeight: 1.65,
      margin: 0,
      opacity: 0.9
    }
  }, "Aprendi media\xE7\xE3o antes de aprender UX. Negocia\xE7\xE3o antes de prototipa\xE7\xE3o. A ler conflitos de interesse entre partes antes de mapear jornadas."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '18px',
      lineHeight: 1.65,
      margin: 0,
      opacity: 0.9
    }
  }, "Hoje trabalho com startups em busca de product-market fit e empresas em transforma\xE7\xE3o \u2014 n\xE3o para entregar interfaces, mas para encontrar o que precisa mudar numa categoria para o produto ter raz\xE3o de existir."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '40px',
      marginTop: '16px',
      borderTop: '1px solid rgba(237,232,220,0.15)',
      paddingTop: '24px'
    }
  }, [['Direito', 'Mediação · negociação'], ['Sociologia', 'Comportamento humano'], ['Growth Design', 'LTV · CAC · retenção']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '22px'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '12px',
      letterSpacing: '0.04em',
      opacity: 0.6
    }
  }, v))))));
}
window.About = About;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/CaseStudy.jsx
try { (() => {
// CaseStudy — detail view opened from the Work grid.
const DS_CASE = window.RodrigoAnselmoDesignSystem_df04b1;
const CASE_DETAIL = {
  licitacoes: {
    client: 'Licitacoes',
    tag: 'Setor público',
    urgent: false,
    title: 'Burocracia tem UX. E a maioria é péssima.',
    intro: 'Licitações públicas são um mercado imenso e quase inacessível para pequenas e médias empresas. O problema não era falta de interesse — era fricção de descoberta.',
    move: 'Redesenhei o sistema de apresentação e criei uma área logada com recomendação personalizada de editais.',
    result: 'Empresas passaram a encontrar oportunidades relevantes em vez de se perder no volume. Burocracia transformada em experiência de produto.'
  },
  moodbe: {
    client: 'MoodBe',
    tag: 'Lançamento',
    urgent: true,
    title: 'E se o date fosse sobre o que você quer viver?',
    intro: 'A lógica de todos os apps de relacionamento é a mesma: você julga a pessoa e decide se quer encontrá-la.',
    move: 'MoodBe inverte isso. O usuário escolhe a experiência — o que quer fazer, onde, com que energia. Depois encontra pessoas que querem o mesmo.',
    result: 'Ruptura de categoria em andamento. Lançamento em curso com fundador norte-americano.'
  },
  ems: {
    client: 'EMS',
    tag: 'Growth',
    urgent: false,
    title: 'Pontos de venda invisíveis não existem.',
    intro: 'PDVs não visitados são receita que não acontece.',
    move: 'Com segmentação de público e régua de comunicação dirigida, ajudei a transformar pontos inativos em pontos ativos.',
    result: 'Aumento de aquisição e retenção onde a operação comercial não chegava. Resultado mensurável, escala real. (Detalhes sob NDA.)'
  }
};
function CaseStudy({
  id,
  onBack
}) {
  const {
    Tag,
    Eyebrow,
    AccentLine
  } = DS_CASE;
  const c = CASE_DETAIL[id];
  if (!c) return null;
  const blocks = [['Contexto', c.intro], ['O movimento', c.move], ['Resultado', c.result]];
  return /*#__PURE__*/React.createElement("article", {
    style: {
      background: 'var(--color-cream-light)',
      color: 'var(--color-navy)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      padding: 'clamp(48px, 8vw, 96px) clamp(24px, 8vw, 80px)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      marginBottom: '32px',
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-cream)',
      opacity: 0.7
    }
  }, "\u2190 Todos os casos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '13px',
      letterSpacing: '0.04em',
      opacity: 0.8
    }
  }, c.client), /*#__PURE__*/React.createElement(Tag, {
    variant: c.urgent ? 'blood' : 'navy'
  }, c.tag)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(36px, 6vw, 72px)',
      lineHeight: 1.0,
      margin: 0,
      maxWidth: '18ch'
    }
  }, c.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'clamp(56px, 9vw, 96px) clamp(24px, 8vw, 80px)',
      display: 'flex',
      flexDirection: 'column',
      gap: '48px',
      maxWidth: '900px'
    }
  }, blocks.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'grid',
      gridTemplateColumns: '180px 1fr',
      gap: '32px',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  }, i === 0 ? /*#__PURE__*/React.createElement(Eyebrow, null, k) : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '14px',
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-text-muted)'
    }
  }, /*#__PURE__*/React.createElement(AccentLine, {
    length: "28px"
  }), k)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: i === 2 ? 'var(--font-display)' : 'var(--font-body)',
      fontStyle: i === 2 ? 'italic' : 'normal',
      fontWeight: 400,
      fontSize: i === 2 ? '28px' : '18px',
      lineHeight: i === 2 ? 1.4 : 1.65,
      margin: 0,
      maxWidth: '60ch'
    }
  }, v)))));
}
window.CaseStudy = CaseStudy;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/CaseStudy.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Contact.jsx
try { (() => {
// Contact — blood-free CTA band on cream, plus footer.
const DS_CONTACT = window.RodrigoAnselmoDesignSystem_df04b1;
function Contact() {
  const {
    Button,
    AccentLine
  } = DS_CONTACT;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-cream)',
      color: 'var(--color-navy)',
      padding: 'clamp(56px, 9vw, 96px) clamp(24px, 8vw, 80px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 6fr) minmax(0, 5fr)',
      gap: 'clamp(40px, 6vw, 80px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }
  }, /*#__PURE__*/React.createElement(AccentLine, {
    length: "56px",
    weight: "2px"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(36px, 6vw, 64px)',
      lineHeight: 1.0,
      margin: 0,
      maxWidth: '14ch'
    }
  }, "Sua empresa precisa se mover?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '18px',
      lineHeight: 1.65,
      margin: 0,
      maxWidth: '48ch',
      color: 'var(--color-text-muted)'
    }
  }, "Para founders, CPOs e heads of growth no ponto de inflex\xE3o \u2014 quando o produto precisa encontrar sua raz\xE3o de existir.")), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      padding: '32px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: '24px',
      margin: 0,
      lineHeight: 1.4
    }
  }, "Recebido. Respondo em at\xE9 dois dias \xFAteis.")) : /*#__PURE__*/React.createElement(React.Fragment, null, [['Nome', 'text', 'Como te chamo'], ['Email', 'email', 'voce@empresa.com']].map(([label, type, ph]) => /*#__PURE__*/React.createElement("label", {
    key: label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    required: true,
    type: type,
    placeholder: ph,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      padding: '12px 14px',
      border: '1px solid var(--color-border)',
      borderRadius: 0,
      background: 'var(--color-cream-light)',
      color: 'var(--color-navy)',
      outline: 'none'
    },
    onFocus: e => e.target.style.borderColor = 'var(--color-navy)',
    onBlur: e => e.target.style.borderColor = 'var(--color-border)'
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-text-muted)'
    }
  }, "O que precisa mudar"), /*#__PURE__*/React.createElement("textarea", {
    rows: 3,
    placeholder: "Em uma frase.",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      padding: '12px 14px',
      border: '1px solid var(--color-border)',
      borderRadius: 0,
      resize: 'vertical',
      background: 'var(--color-cream-light)',
      color: 'var(--color-navy)',
      outline: 'none'
    },
    onFocus: e => e.target.style.borderColor = 'var(--color-navy)',
    onBlur: e => e.target.style.borderColor = 'var(--color-border)'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '8px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit"
  }, "Enviar"))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      padding: '40px clamp(24px, 8vw, 80px)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
      borderTop: '1px solid rgba(237,232,220,0.12)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-light.png",
    alt: "Rodrigo Anselmo",
    style: {
      width: '36px',
      height: '36px',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: '20px'
    }
  }, "Rodrigo Anselmo")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '12px',
      letterSpacing: '0.04em',
      opacity: 0.5
    }
  }, "@rodrigoanselmo \xB7 Growth Design na era da IA"));
}
window.Contact = Contact;
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Hero.jsx
try { (() => {
// Hero — asymmetric, navy, one dominant headline. Space as declaration.
const DS_HERO = window.RodrigoAnselmoDesignSystem_df04b1;
function Hero({
  onNav
}) {
  const {
    Button,
    Eyebrow
  } = DS_HERO;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-navy)',
      color: 'var(--color-cream)',
      padding: 'clamp(64px, 12vw, 140px) clamp(24px, 8vw, 80px)',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 7fr) minmax(0, 4fr)',
      gap: '48px',
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    onDark: true
  }, "Growth Designer \xB7 ex-advogado"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(48px, 8vw, 88px)',
      lineHeight: 1.0,
      margin: 0,
      letterSpacing: '-0.01em',
      maxWidth: '16ch',
      textWrap: 'balance'
    }
  }, "Experi\xEAncias que movem mercados."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 400,
      fontSize: '18px',
      lineHeight: 1.65,
      margin: 0,
      maxWidth: '52ch',
      opacity: 0.85
    }
  }, "Uno a velocidade da IA com julgamento humano para empresas que n\xE3o podem errar a dire\xE7\xE3o. Velocidade sem dire\xE7\xE3o \xE9 s\xF3 desperd\xEDcio r\xE1pido."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '16px',
      marginTop: '8px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNav('work')
  }, "Ver os casos"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNav('about'),
    style: {
      color: 'var(--color-cream)',
      borderColor: 'var(--color-cream)'
    }
  }, "A hist\xF3ria"))), /*#__PURE__*/React.createElement("aside", {
    style: {
      borderLeft: '2px solid var(--color-blood)',
      paddingLeft: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: '26px',
      lineHeight: 1.4,
      margin: 0
    }
  }, "O UX designer como o mercado conhecia acabou."), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      fontWeight: 500,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      opacity: 0.6
    }
  }, "Brand Brain \xB7 Pilar 01")));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Nav.jsx
try { (() => {
// Nav — fixed top bar for the portfolio. Working section links + blood CTA.
const DS = window.RodrigoAnselmoDesignSystem_df04b1;
function Nav({
  current,
  onNav
}) {
  const {
    Button
  } = DS;
  const links = [{
    id: 'home',
    label: 'Início'
  }, {
    id: 'work',
    label: 'Casos'
  }, {
    id: 'about',
    label: 'Sobre'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px clamp(24px, 8vw, 80px)',
      background: 'rgba(15,26,46,0.92)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(237,232,220,0.12)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNav('home'),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-light.png",
    alt: "Rodrigo Anselmo",
    style: {
      width: '40px',
      height: '40px',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: '20px',
      color: 'var(--color-cream)',
      lineHeight: 1,
      borderLeft: '2px solid var(--color-blood)',
      paddingLeft: '14px'
    }
  }, "Rodrigo Anselmo")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(16px, 4vw, 40px)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.id,
    onClick: () => onNav(l.id),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-cream)',
      opacity: current === l.id ? 1 : 0.55,
      borderBottom: current === l.id ? '1.5px solid var(--color-blood)' : '1.5px solid transparent',
      paddingBottom: '4px',
      transition: 'opacity 150ms ease-out'
    }
  }, l.label)), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => onNav('contact')
  }, "Vamos conversar")));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Work.jsx
try { (() => {
// Work — case study grid on cream-light. Clicking a card opens the case.
const DS_WORK = window.RodrigoAnselmoDesignSystem_df04b1;
const CASES = [{
  id: 'licitacoes',
  client: 'Licitacoes',
  tag: 'Setor público',
  title: 'Burocracia tem UX. E a maioria é péssima.',
  summary: 'Redesenho do sistema de licitações + área logada com recomendação personalizada de editais.',
  metric: 'Descoberta de oportunidades antes invisíveis'
}, {
  id: 'moodbe',
  client: 'MoodBe',
  tag: 'Lançamento',
  urgent: true,
  title: 'E se o date fosse sobre o que você quer viver?',
  summary: 'Inversão da lógica dos apps de relacionamento: escolhe-se a experiência, depois as pessoas.',
  metric: 'Ruptura de categoria · lançamento US em curso'
}, {
  id: 'ems',
  client: 'EMS',
  tag: 'Growth',
  title: 'Pontos de venda invisíveis não existem.',
  summary: 'Segmentação de público e régua de comunicação dirigida para reativar PDVs inativos.',
  metric: 'Aquisição e retenção mensuráveis (sob NDA)'
}];
function Work({
  onOpen
}) {
  const {
    Eyebrow,
    Tag
  } = DS_WORK;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-cream-light)',
      color: 'var(--color-navy)',
      padding: 'clamp(56px, 9vw, 96px) clamp(24px, 8vw, 80px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '48px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Receipts"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(32px, 5vw, 52px)',
      lineHeight: 1.05,
      margin: 0,
      maxWidth: '20ch'
    }
  }, "Produtos que mudam comportamento.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1px',
      background: 'var(--color-border)',
      border: '1px solid var(--color-border)'
    }
  }, CASES.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.id,
    onClick: () => onOpen(c.id),
    style: {
      textAlign: 'left',
      cursor: 'pointer',
      border: 'none',
      background: 'var(--color-cream-light)',
      padding: '32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      minHeight: '320px',
      transition: 'background 150ms ease-out',
      borderTop: c.urgent ? '2px solid var(--color-blood)' : '2px solid transparent'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--color-cream)',
    onMouseLeave: e => e.currentTarget.style.background = 'var(--color-cream-light)'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '13px',
      letterSpacing: '0.04em',
      color: 'var(--color-text-muted)'
    }
  }, c.client), /*#__PURE__*/React.createElement(Tag, {
    variant: c.urgent ? 'blood' : 'outline'
  }, c.tag)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '26px',
      lineHeight: 1.15,
      margin: 0,
      flex: 1
    }
  }, c.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      lineHeight: 1.55,
      margin: 0,
      color: 'var(--color-text-muted)'
    }
  }, c.summary), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--color-blood)'
    }
  }, "Abrir caso \u2192")))));
}
window.Work = Work;
window.CASES = CASES;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Work.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/Feed.jsx
try { (() => {
// Feed — Instagram profile + post detail. Composes the PostCard primitive.
const DS_SOCIAL = window.RodrigoAnselmoDesignSystem_df04b1;
const POSTS = [{
  mode: 'navy',
  label: 'Growth Design',
  headline: 'O UX designer que o mercado conhecia acabou.',
  subhead: 'O trabalho agora é a empatia que a máquina não fabrica.'
}, {
  mode: 'blood',
  label: 'Ruptura',
  headline: 'A IA não abriu oportunidades. Fechou as antigas.'
}, {
  mode: 'cream',
  label: 'Método',
  headline: 'Velocidade sem direção é só desperdício rápido.',
  subhead: 'Direção é a parte que a máquina não entrega.'
}, {
  mode: 'navy',
  label: 'Voice',
  headline: 'Quando uma profissão morreu, declara a morte. Sem nostalgia.'
}, {
  mode: 'cream',
  label: 'Receipts',
  headline: 'Burocracia tem UX. E a maioria é péssima.',
  subhead: 'Licitacoes — descoberta transformada em produto.'
}, {
  mode: 'navy',
  label: 'Positioning',
  headline: 'UX é mediação, não advocacia.'
}, {
  mode: 'blood',
  label: 'MoodBe',
  headline: 'E se o date fosse sobre o que você quer viver?'
}, {
  mode: 'navy',
  label: 'Story',
  headline: 'Fui advogado. Virei designer.',
  subhead: 'A formação em direito é minha maior vantagem.'
}, {
  mode: 'cream',
  label: 'Princípio',
  headline: 'O quase perfeito. A experiência que permanece.'
}];
function ProfileHeader() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '32px',
      padding: '32px 0',
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '96px',
      height: '96px',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-dark.png",
    alt: "Rodrigo Anselmo",
    style: {
      width: '96px',
      height: '96px',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '18px',
      color: 'var(--color-navy)'
    }
  }, "@rodrigoanselmo"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-blood)'
    }
  }, "Growth Designer")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '24px',
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      color: 'var(--color-text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--color-navy)'
    }
  }, "128"), " posts"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--color-navy)'
    }
  }, "14,2k"), " seguidores")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      lineHeight: 1.5,
      margin: 0,
      maxWidth: '46ch',
      color: 'var(--color-navy)'
    }
  }, "Produtos que mudam comportamento \xB7 Growth Design na era da IA \xB7 por que velocidade sem dire\xE7\xE3o \xE9 s\xF3 desperd\xEDcio r\xE1pido.")));
}
function Feed() {
  const {
    PostCard
  } = DS_SOCIAL;
  const [open, setOpen] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '0 24px 64px'
    }
  }, /*#__PURE__*/React.createElement(ProfileHeader, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '8px',
      paddingTop: '8px'
    }
  }, POSTS.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setOpen(i),
    style: {
      padding: 0,
      border: 'none',
      cursor: 'pointer',
      background: 'none',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement(PostCard, p)))), open !== null && /*#__PURE__*/React.createElement("div", {
    onClick: () => setOpen(null),
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(15,26,46,0.82)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 'min(520px, 92vw)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(PostCard, POSTS[open]), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '11px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-cream)',
      opacity: 0.6
    }
  }, POSTS[open].mode, " \xB7 1080 \xD7 1080"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(null),
    style: {
      background: 'var(--color-blood)',
      color: 'var(--color-cream)',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontWeight: 500,
      fontSize: '12px',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      padding: '10px 18px'
    }
  }, "Fechar")))));
}
window.Feed = Feed;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/Feed.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AccentLine = __ds_scope.AccentLine;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.PostCard = __ds_scope.PostCard;

})();
