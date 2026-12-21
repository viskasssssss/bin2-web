// Static markup for the bin2 landing page.
// Rendered by app/page.tsx with dangerouslySetInnerHTML; interactions live in public/bin2.js.
export const landingMarkup = `<a class="skip" href="#main">Skip to content</a>

<header class="site-header" id="siteHeader">
  <div class="wrap header-inner">
    <a class="brand" href="#top" aria-label="bin2 — back to top">
      <img class="logo brand-logo only-dark" src="./bin2-dark.svg" alt="" width="84" height="28">
      <img class="logo brand-logo only-light" src="./bin2-light.svg" alt="" width="84" height="28">
    </a>
    <nav class="site-nav" aria-label="Primary">
      <a class="u-link" href="https://docs.rs/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m22.903 11.728-4.528-1.697V4.945a1.69 1.69 0 0 0-1.097-1.58l-4.687-1.757a1.668 1.668 0 0 0-1.186 0L6.717 3.366a1.687 1.687 0 0 0-1.097 1.58v5.085l-4.528 1.697A1.69 1.69 0 0 0 0 13.308v5.16c0 .638.36 1.224.933 1.51l4.687 2.344a1.68 1.68 0 0 0 1.51 0L12 19.884l4.87 2.438a1.68 1.68 0 0 0 1.51 0l4.687-2.344a1.69 1.69 0 0 0 .933-1.51v-5.16c0-.703-.436-1.331-1.097-1.58zm-6.122-1.66-3.984 1.496V8.367l3.984-1.734zM7.22 4.88 12 3.09l4.781 1.79v.028L12 6.848l-4.781-1.94Zm3.937 13.645-3.984 1.992V16.81l3.984-1.818zm0-5.25-4.781 1.94-4.781-1.94v-.028l4.781-1.79 4.781 1.79zm11.25 5.25-3.984 1.992V16.81l3.984-1.818zm0-5.25-4.781 1.94-4.781-1.94v-.028l4.781-1.79 4.781 1.79z"/></svg>docs.rs</a>
      <a class="u-link" href="https://crates.io/crates/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.7 20.1 7 12 11.3 3.9 7ZM3.55 7.6 11.45 12.15V20.9L3.55 16.35ZM20.45 7.6 12.55 12.15V20.9L20.45 16.35Z"/></svg>crates.io</a>
      <a class="u-link" href="https://github.com/viskasssssss/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>GitHub</a>
      <button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to light theme" title="Switch to light theme">
        <svg class="ico only-dark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.1M12 19.4v2.1M2.5 12h2.1M19.4 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>
        <svg class="ico only-light" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>
      </button>
    </nav>
  </div>
</header>

<main id="main">
  <!-- ================= HERO ================= -->
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <img class="logo hero-logo only-dark hi" style="--d:0ms" src="./bin2-dark.svg" alt="bin2" width="144" height="48">
        <img class="logo hero-logo only-light hi" style="--d:0ms" src="./bin2-light.svg" alt="bin2" width="144" height="48">

        <h1 class="hero-headline hi" id="hero-title" style="--d:90ms">Simple, safe binary serialization for Rust.<span class="cursor" aria-hidden="true">▋</span></h1>

        <p class="hero-desc hi" style="--d:170ms">Zero external dependencies (std only). Lightweight, memory-safe, and powered by <code>#[derive(BinRepr)]</code>.</p>

        <div class="hero-actions hi" style="--d:250ms">
          <div class="hero-buttons">
            <a class="btn btn-solid" href="#examples">Get Started</a>
            <a class="btn btn-outline" href="https://github.com/viskasssssss/bin2/tree/main/examples" target="_blank" rel="noopener noreferrer">Examples
              <svg class="ico ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </a>
          </div>
          <div class="cmd" role="group" aria-label="Install command">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <code class="cmd-text">cargo add bin2</code>
            <button class="copy-btn" type="button" data-copy="cargo add bin2" aria-label="Copy install command" title="Copy">
              <svg class="ico ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-.3a1.7 1.7 0 0 1-1.7-1.7V5.2a1.7 1.7 0 0 1 1.7-1.7h8.6a1.7 1.7 0 0 1 1.7 1.7v.3"/></svg>
              <svg class="ico ic-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="code-win hero-code">
        <div class="code-head">
          <span class="code-name">hello-bin2.rs</span>
          <span class="code-meta">
            <span class="badge">v0.2</span>
            <button class="copy-btn" type="button" data-copy-target="heroCode" aria-label="Copy Rust example code" title="Copy">
              <svg class="ico ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-.3a1.7 1.7 0 0 1-1.7-1.7V5.2a1.7 1.7 0 0 1 1.7-1.7h8.6a1.7 1.7 0 0 1 1.7 1.7v.3"/></svg>
              <svg class="ico ic-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
            </button>
          </span>
        </div>
        <pre class="code" tabindex="0" aria-label="Rust quick usage example"><code id="heroCode"><span class="line" style="--i:0"><span class="tk-kw">fn</span> <span class="tk-fn">main</span><span class="tk-pun">()</span> <span class="tk-pun">-&gt;</span> <span class="tk-ty">std::io::Result</span><span class="tk-pun">&lt;()&gt;</span> <span class="tk-pun">{</span>
</span><span class="line" style="--i:1">    <span class="tk-com">// Serialize a string</span>
</span><span class="line" style="--i:2">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> writer <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Writer</span><span class="tk-pun">::</span><span class="tk-fn">new</span><span class="tk-pun">();</span>
</span><span class="line" style="--i:3">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-str">"Hello, bin2!"</span><span class="tk-pun">.</span><span class="tk-fn">to_string</span><span class="tk-pun">())?;</span>
</span><span class="line" style="--i:4">
</span><span class="line" style="--i:5">    <span class="tk-com">// Write binary data to a file</span>
</span><span class="line" style="--i:6">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> output <span class="tk-pun">=</span> std<span class="tk-pun">::</span>fs<span class="tk-pun">::</span><span class="tk-ty">File</span><span class="tk-pun">::</span><span class="tk-fn">create</span><span class="tk-pun">(</span><span class="tk-str">"hello.bin"</span><span class="tk-pun">)?;</span>
</span><span class="line" style="--i:7">    writer<span class="tk-pun">.</span><span class="tk-fn">write_to</span><span class="tk-pun">(&amp;</span><span class="tk-kw">mut</span> output<span class="tk-pun">)?;</span>
</span><span class="line" style="--i:8">
</span><span class="line" style="--i:9">    <span class="tk-com">// Read the binary file</span>
</span><span class="line" style="--i:10">    <span class="tk-kw">let</span> bytes <span class="tk-pun">=</span> std<span class="tk-pun">::</span>fs<span class="tk-pun">::</span><span class="tk-fn">read</span><span class="tk-pun">(</span><span class="tk-str">"hello.bin"</span><span class="tk-pun">)?;</span>
</span><span class="line" style="--i:11">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> reader <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Reader</span><span class="tk-pun">::</span><span class="tk-fn">from_bytes</span><span class="tk-pun">(&amp;</span>bytes<span class="tk-pun">);</span>
</span><span class="line" style="--i:12">
</span><span class="line" style="--i:13">    <span class="tk-com">// Deserialize the string</span>
</span><span class="line" style="--i:14">    <span class="tk-macro">println!</span><span class="tk-pun">(</span><span class="tk-str">"{}"</span><span class="tk-pun">,</span> reader<span class="tk-pun">.</span><span class="tk-fn">read</span><span class="tk-pun">::&lt;</span><span class="tk-ty">String</span><span class="tk-pun">&gt;()?);</span>
</span><span class="line" style="--i:15">    <span class="tk-fn">Ok</span><span class="tk-pun">(())</span>
</span><span class="line" style="--i:16"><span class="tk-pun">}</span>
</span></code></pre>

        <div class="bytefold" id="bytefold">
          <button class="bytefold-btn" id="bytesToggle" type="button" aria-expanded="false" aria-controls="bytesPreview">
            <svg class="ico bytefold-glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="4.6" height="4.6" rx="1"/><rect x="9.7" y="6" width="4.6" height="4.6" rx="1"/><rect x="15.9" y="6" width="4.6" height="4.6" rx="1"/><rect x="3.5" y="13.4" width="4.6" height="4.6" rx="1"/><rect x="9.7" y="13.4" width="4.6" height="4.6" rx="1"/></svg>
            <span>Inspect Bytes</span>
            <svg class="ico bytefold-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="bytefold-panel" id="bytesPreview">
            <div class="bytefold-inner">
              <div class="byte-group">
                <p class="byte-cap">Length prefix <span>· u32, little-endian = 12</span></p>
                <div class="byte-seq" aria-hidden="true">
                  <span class="byte-br">[</span>
                  <span class="byte b-len" data-tip="len[0] = 0x0c">0c</span>
                  <span class="byte b-len" data-tip="len[1] = 0x00">00</span>
                  <span class="byte b-len" data-tip="len[2] = 0x00">00</span>
                  <span class="byte b-len" data-tip="len[3] = 0x00">00</span>
                  <span class="byte-br">]</span>
                </div>
              </div>
              <div class="byte-group">
                <p class="byte-cap">UTF-8 payload <span>· 12 bytes</span></p>
                <div class="byte-seq" aria-hidden="true">
                  <span class="byte-br">[</span>
                  <span class="byte b-pay" data-tip="'H' = 0x48">48</span>
                  <span class="byte b-pay" data-tip="'e' = 0x65">65</span>
                  <span class="byte b-pay" data-tip="'l' = 0x6c">6c</span>
                  <span class="byte b-pay" data-tip="'l' = 0x6c">6c</span>
                  <span class="byte b-pay" data-tip="'o' = 0x6f">6f</span>
                  <span class="byte b-pay" data-tip="',' = 0x2c">2c</span>
                  <span class="byte b-pay" data-tip="space = 0x20">20</span>
                  <span class="byte b-pay" data-tip="'b' = 0x62">62</span>
                  <span class="byte b-pay" data-tip="'i' = 0x69">69</span>
                  <span class="byte b-pay" data-tip="'n' = 0x6e">6e</span>
                  <span class="byte b-pay" data-tip="'2' = 0x32">32</span>
                  <span class="byte b-pay" data-tip="'!' = 0x21">21</span>
                  <span class="byte-br">]</span>
                </div>
              </div>
              <p class="sr-only">Raw bytes: 0c 00 00 00 48 65 6c 6c 6f 2c 20 62 69 6e 32 21. The first four bytes are a little-endian u32 length prefix (12), followed by 12 bytes of UTF-8 payload.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= FEATURES ================= -->
  <section class="features" id="features" aria-label="Features">
    <div class="wrap">
      <div class="features-grid">
        <div class="reveal" style="--d:0ms">
          <article class="feature">
            <h2 class="feature-title"><span class="feature-num">[01]</span> Zero Dependencies</h2>
            <p class="feature-text">Uses only Rust&apos;s <code>std</code>. Fast builds, zero supply-chain bloat.</p>
          </article>
        </div>
        <div class="reveal" style="--d:70ms">
          <article class="feature">
            <h2 class="feature-title"><span class="feature-num">[02]</span> Memory Safe</h2>
            <p class="feature-text">Written in safe Rust with clean <code>std::io::Result</code> error handling.</p>
          </article>
        </div>
        <div class="reveal" style="--d:140ms">
          <article class="feature">
            <h2 class="feature-title"><span class="feature-num">[03]</span> #[derive(BinRepr)]</h2>
            <p class="feature-text">Automatic binary serialization for your custom structs and enums.</p>
          </article>
        </div>
        <div class="reveal" style="--d:210ms">
          <article class="feature">
            <h2 class="feature-title"><span class="feature-num">[04]</span> Small &amp; Fast</h2>
            <p class="feature-text">Minimal binary footprint and straightforward byte-level control.</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= EXAMPLES ================= -->
  <section class="examples" id="examples" aria-labelledby="examples-title">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow">// documentation</p>
        <h2 class="sec-title" id="examples-title">Examples</h2>
      </header>

      <div class="tabbar" role="tablist" aria-label="Code examples">
        <button class="tab is-active" type="button" role="tab" id="tab-usage" aria-selected="true" aria-controls="panel-usage" tabindex="0">Quick Usage</button>
        <button class="tab" type="button" role="tab" id="tab-derive" aria-selected="false" aria-controls="panel-derive" tabindex="-1">#[derive(BinRepr)]</button>
        <button class="tab" type="button" role="tab" id="tab-types" aria-selected="false" aria-controls="panel-types" tabindex="-1">Supported Types</button>
        <span class="tab-ind" aria-hidden="true"></span>
      </div>

      <div class="tab-panels">
        <!-- Quick Usage -->
        <section class="tab-panel is-active" role="tabpanel" id="panel-usage" aria-labelledby="tab-usage" tabindex="0">
          <div class="code-win">
            <div class="code-head">
              <span class="code-name">hello-bin2.rs</span>
              <span class="code-meta">
                <button class="copy-btn" type="button" data-copy-target="usageCode" aria-label="Copy Quick Usage example" title="Copy">
                  <svg class="ico ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-.3a1.7 1.7 0 0 1-1.7-1.7V5.2a1.7 1.7 0 0 1 1.7-1.7h8.6a1.7 1.7 0 0 1 1.7 1.7v.3"/></svg>
                  <svg class="ico ic-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
                </button>
              </span>
            </div>
            <pre class="code" tabindex="0" aria-label="Quick usage example"><code id="usageCode"><span class="line"><span class="tk-kw">fn</span> <span class="tk-fn">main</span><span class="tk-pun">()</span> <span class="tk-pun">-&gt;</span> <span class="tk-ty">std::io::Result</span><span class="tk-pun">&lt;()&gt;</span> <span class="tk-pun">{</span>
</span><span class="line">    <span class="tk-com">// Serialize a string</span>
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> writer <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Writer</span><span class="tk-pun">::</span><span class="tk-fn">new</span><span class="tk-pun">();</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-str">"Hello, bin2!"</span><span class="tk-pun">.</span><span class="tk-fn">to_string</span><span class="tk-pun">())?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Write binary data to a file</span>
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> output <span class="tk-pun">=</span> std<span class="tk-pun">::</span>fs<span class="tk-pun">::</span><span class="tk-ty">File</span><span class="tk-pun">::</span><span class="tk-fn">create</span><span class="tk-pun">(</span><span class="tk-str">"hello.bin"</span><span class="tk-pun">)?;</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write_to</span><span class="tk-pun">(&amp;</span><span class="tk-kw">mut</span> output<span class="tk-pun">)?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Read the binary file</span>
</span><span class="line">    <span class="tk-kw">let</span> bytes <span class="tk-pun">=</span> std<span class="tk-pun">::</span>fs<span class="tk-pun">::</span><span class="tk-fn">read</span><span class="tk-pun">(</span><span class="tk-str">"hello.bin"</span><span class="tk-pun">)?;</span>
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> reader <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Reader</span><span class="tk-pun">::</span><span class="tk-fn">from_bytes</span><span class="tk-pun">(&amp;</span>bytes<span class="tk-pun">);</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Deserialize the string</span>
</span><span class="line">    <span class="tk-macro">println!</span><span class="tk-pun">(</span><span class="tk-str">"{}"</span><span class="tk-pun">,</span> reader<span class="tk-pun">.</span><span class="tk-fn">read</span><span class="tk-pun">::&lt;</span><span class="tk-ty">String</span><span class="tk-pun">&gt;()?);</span>
</span><span class="line">    <span class="tk-fn">Ok</span><span class="tk-pun">(())</span>
</span><span class="line"><span class="tk-pun">}</span>
</span></code></pre>
          </div>

          <aside class="ex-notes">
            <h3 class="ex-title">How it encodes</h3>
            <p>Every value is appended to an in-memory buffer as little-endian bytes. Integers and floats use their natural fixed width, <code>bool</code> is a single <code>0x00</code> or <code>0x01</code> byte, and a <code>String</code> is a <code>u32</code> byte length followed by its UTF-8 payload.</p>
            <p><code>Writer::write_to</code> flushes the buffer into any <code>std::io::Write</code>. <code>Reader::from_bytes</code> reads the same layout back, with default decoding limits enabled.</p>
            <div class="wire">
              <div class="wire-row"><span class="wire-k">len</span><span class="wire-v strong">0c 00 00 00</span></div>
              <div class="wire-row"><span class="wire-k">utf-8</span><span class="wire-v">48 65 6c 6c 6f 2c 20 62 69 6e 32 21</span></div>
            </div>
            <p class="ex-cap">&quot;Hello, bin2!&quot; on the wire: 4 bytes of length, then 12 bytes of UTF-8.</p>
          </aside>
        </section>

        <!-- Derive -->
        <section class="tab-panel" role="tabpanel" id="panel-derive" aria-labelledby="tab-derive" tabindex="0" hidden>
          <div class="code-win">
            <div class="code-head">
              <span class="code-name">derive_example.rs</span>
              <span class="code-meta">
                <button class="copy-btn" type="button" data-copy-target="deriveCode" aria-label="Copy BinRepr derive example" title="Copy">
                  <svg class="ico ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-.3a1.7 1.7 0 0 1-1.7-1.7V5.2a1.7 1.7 0 0 1 1.7-1.7h8.6a1.7 1.7 0 0 1 1.7 1.7v.3"/></svg>
                  <svg class="ico ic-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
                </button>
              </span>
            </div>
            <pre class="code" tabindex="0" aria-label="BinRepr derive example"><code id="deriveCode"><span class="line"><span class="tk-kw">use</span> bin2<span class="tk-pun">::</span><span class="tk-ty">BinRepr</span><span class="tk-pun">;</span>
</span><span class="line">
</span><span class="line"><span class="tk-com">// Structs with named fields derive BinRepr directly.</span>
</span><span class="line"><span class="tk-pun">#[</span><span class="tk-macro">derive</span><span class="tk-pun">(</span><span class="tk-fn">BinRepr</span><span class="tk-pun">)]</span>
</span><span class="line"><span class="tk-kw">struct</span> <span class="tk-ty">Player</span> <span class="tk-pun">{</span>
</span><span class="line">    id<span class="tk-pun">:</span> <span class="tk-ty">u32</span><span class="tk-pun">,</span>
</span><span class="line">    name<span class="tk-pun">:</span> <span class="tk-ty">String</span><span class="tk-pun">,</span>
</span><span class="line">    alive<span class="tk-pun">:</span> <span class="tk-ty">bool</span><span class="tk-pun">,</span>
</span><span class="line"><span class="tk-pun">}</span>
</span><span class="line">
</span><span class="line"><span class="tk-com">// Enums work too: a tag is written first, then the</span>
</span><span class="line"><span class="tk-com">// fields of whichever variant is active.</span>
</span><span class="line"><span class="tk-pun">#[</span><span class="tk-macro">derive</span><span class="tk-pun">(</span><span class="tk-fn">BinRepr</span><span class="tk-pun">)]</span>
</span><span class="line"><span class="tk-kw">enum</span> <span class="tk-ty">Command</span> <span class="tk-pun">{</span>
</span><span class="line">    Stop<span class="tk-pun">,</span>
</span><span class="line">    Move <span class="tk-pun">{</span> x<span class="tk-pun">:</span> <span class="tk-ty">i32</span><span class="tk-pun">,</span> y<span class="tk-pun">:</span> <span class="tk-ty">i32</span> <span class="tk-pun">},</span>
</span><span class="line">    Say<span class="tk-pun">(</span><span class="tk-ty">String</span><span class="tk-pun">),</span>
</span><span class="line"><span class="tk-pun">}</span>
</span><span class="line">
</span><span class="line"><span class="tk-kw">fn</span> <span class="tk-fn">main</span><span class="tk-pun">()</span> <span class="tk-pun">-&gt;</span> <span class="tk-ty">std::io::Result</span><span class="tk-pun">&lt;()&gt;</span> <span class="tk-pun">{</span>
</span><span class="line">    <span class="tk-kw">let</span> player <span class="tk-pun">=</span> <span class="tk-ty">Player</span> <span class="tk-pun">{</span> id<span class="tk-pun">:</span> <span class="tk-num">7</span><span class="tk-pun">,</span> name<span class="tk-pun">:</span> <span class="tk-str">"Ada"</span><span class="tk-pun">.</span><span class="tk-fn">into</span><span class="tk-pun">(),</span> alive<span class="tk-pun">:</span> <span class="tk-kw">true</span> <span class="tk-pun">};</span>
</span><span class="line">
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> writer <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Writer</span><span class="tk-pun">::</span><span class="tk-fn">new</span><span class="tk-pun">();</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span>player<span class="tk-pun">)?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> reader <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Reader</span><span class="tk-pun">::</span><span class="tk-fn">from_bytes</span><span class="tk-pun">(</span>writer<span class="tk-pun">.</span><span class="tk-fn">bytes</span><span class="tk-pun">());</span>
</span><span class="line">    <span class="tk-kw">let</span> restored <span class="tk-pun">=</span> reader<span class="tk-pun">.</span><span class="tk-fn">read</span><span class="tk-pun">::&lt;</span><span class="tk-ty">Player</span><span class="tk-pun">&gt;()?;</span>
</span><span class="line">    <span class="tk-macro">println!</span><span class="tk-pun">(</span><span class="tk-str">"{} is alive: {}"</span><span class="tk-pun">,</span> restored<span class="tk-pun">.</span>name<span class="tk-pun">,</span> restored<span class="tk-pun">.</span>alive<span class="tk-pun">);</span>
</span><span class="line">    <span class="tk-fn">Ok</span><span class="tk-pun">(())</span>
</span><span class="line"><span class="tk-pun">}</span>
</span></code></pre>
          </div>

          <aside class="ex-notes">
            <h3 class="ex-title">How it encodes</h3>
            <p><code>BinRepr</code> is a small trait with two methods: <code>write_to</code> and <code>read_from</code>. The <code>bin2-derive</code> macro generates both—each field is written in declaration order and read back in the same order.</p>
            <p>For enums, a 64-bit variant tag is written before the variant&apos;s fields. By default the tag is an FNV-1a hash of the variant name; <code>#[hash(false)]</code> switches to the variant&apos;s index instead.</p>
            <p>The derive comes from the <code>derive</code> feature. Enable it in <code>Cargo.toml</code>:</p>
            <p class="code-line">bin2 = { version = "0.2", features = ["derive"] }</p>
            <p class="ex-more">Manual impl example: <a class="text-link" href="https://github.com/viskasssssss/bin2/blob/main/examples/bin-repr.rs" target="_blank" rel="noopener noreferrer">examples/bin-repr.rs <svg class="ico ext-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a></p>
          </aside>
        </section>

        <!-- Supported Types -->
        <section class="tab-panel" role="tabpanel" id="panel-types" aria-labelledby="tab-types" tabindex="0" hidden>
          <div class="code-win">
            <div class="code-head">
              <span class="code-name">supported_types.rs</span>
              <span class="code-meta">
                <button class="copy-btn" type="button" data-copy-target="typesCode" aria-label="Copy Supported Types example" title="Copy">
                  <svg class="ico ic-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-.3a1.7 1.7 0 0 1-1.7-1.7V5.2a1.7 1.7 0 0 1 1.7-1.7h8.6a1.7 1.7 0 0 1 1.7 1.7v.3"/></svg>
                  <svg class="ico ic-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
                </button>
              </span>
            </div>
            <pre class="code" tabindex="0" aria-label="Supported types example"><code id="typesCode"><span class="line"><span class="tk-kw">use</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Writer</span><span class="tk-pun">;</span>
</span><span class="line">
</span><span class="line"><span class="tk-kw">fn</span> <span class="tk-fn">main</span><span class="tk-pun">()</span> <span class="tk-pun">-&gt;</span> <span class="tk-ty">std::io::Result</span><span class="tk-pun">&lt;()&gt;</span> <span class="tk-pun">{</span>
</span><span class="line">    <span class="tk-kw">let</span> <span class="tk-kw">mut</span> writer <span class="tk-pun">=</span> bin2<span class="tk-pun">::</span><span class="tk-ty">Writer</span><span class="tk-pun">::</span><span class="tk-fn">new</span><span class="tk-pun">();</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Integers and floats: little-endian, fixed width.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-num">42u32</span><span class="tk-pun">)?;</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-num">-7i64</span><span class="tk-pun">)?;</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-num">3.5f64</span><span class="tk-pun">)?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// bool is one byte; char is a 4-byte Unicode scalar.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-kw">true</span><span class="tk-pun">)?;</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-str">'R'</span><span class="tk-pun">)?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// String: u32 byte length, then UTF-8 bytes.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-str">"hello"</span><span class="tk-pun">.</span><span class="tk-fn">to_string</span><span class="tk-pun">())?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Vec and HashMap: u32 count, then each entry.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-macro">vec!</span><span class="tk-pun">[</span><span class="tk-num">1u16</span><span class="tk-pun">,</span> <span class="tk-num">2</span><span class="tk-pun">,</span> <span class="tk-num">3</span><span class="tk-pun">])?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Option: 1-byte tag (0 = None, 1 = Some), then the value.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;</span><span class="tk-fn">Some</span><span class="tk-pun">(</span><span class="tk-num">255u8</span><span class="tk-pun">))?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-com">// Tuples and arrays: elements in order, no length prefix.</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;(</span><span class="tk-num">10u8</span><span class="tk-pun">,</span> <span class="tk-kw">true</span><span class="tk-pun">))?;</span>
</span><span class="line">    writer<span class="tk-pun">.</span><span class="tk-fn">write</span><span class="tk-pun">(&amp;[</span><span class="tk-num">1u8</span><span class="tk-pun">,</span> <span class="tk-num">2</span><span class="tk-pun">,</span> <span class="tk-num">3</span><span class="tk-pun">])?;</span>
</span><span class="line">
</span><span class="line">    <span class="tk-fn">Ok</span><span class="tk-pun">(())</span>
</span><span class="line"><span class="tk-pun">}</span>
</span></code></pre>
          </div>

          <aside class="ex-notes">
            <h3 class="ex-title">How it encodes</h3>
            <p>All integer and float primitives (<code>u8</code>–<code>u128</code>, <code>i8</code>–<code>i128</code>, <code>f32</code>, <code>f64</code>) are stored little-endian at their natural width—no varints, no padding. A <code>bool</code> is one byte (<code>0x00</code> or <code>0x01</code>) and a <code>char</code> is a 4-byte Unicode scalar value.</p>
            <p>Types with a variable number of bytes carry a 4-byte <code>u32</code> count first: <code>String</code>, <code>Vec</code>, <code>HashMap</code> and other sequences. <code>Option</code> writes a one-byte tag, <code>0</code> for <code>None</code> and <code>1</code> for <code>Some</code>, followed by the value.</p>
            <p>Tuples (up to 12 elements) and fixed-size arrays are written as their elements in order, with no length prefix. Because every layout is fixed, encoded bytes are portable across platforms.</p>
          </aside>
        </section>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="wrap footer-inner">
    <a class="brand footer-brand" href="#top" aria-label="bin2 — back to top">
      <svg class="logo footer-logo footer-logo--egg" id="logoEgg" viewBox="0 0 600 200" width="144" height="48" aria-hidden="true" focusable="false">
        <path class="egg-bin" d="m108.1 186.2q-14.7 0-23.1-8.5-8.4-8.6-8.4-23.9l7.5 7.5h-7.5v22.7h-31.3v-157.7h32.4v32.4l-1.1 29.2h7.5l-7.5 7.5q0-15.3 8.4-23.7 8.4-8.7 23.1-8.7 18 0 28.8 12.8 10.8 12.5 10.8 33.7v30.2q0 21.4-10.8 33.9-10.8 12.6-28.8 12.6zm-11.6-28.1q9 0 13.8-5 5-5.2 5-14.5v-28.1q0-9.2-5-14.2-4.8-5.2-13.8-5.2-8.9 0-13.9 5.2-4.9 5-4.9 14.2v28.1q0 9.3 4.9 14.5 5 5 13.9 5zm184.5 25.9h-105.9v-29.4h41.1v-60.3h-35.7v-29.1h65.9v89.4h34.6zm-51.9-137.6q-8.8 0-14.2-4.5-5.2-4.6-5.2-12.4 0-7.7 5.2-12.3 5.4-4.5 14.2-4.5 8.9 0 14.1 4.5 5.4 4.6 5.4 12.3 0 7.8-5.4 12.4-5.2 4.5-14.1 4.5zm107.6 137.6h-32.4v-118.8h31.3v22.7h9.5l-9.5 7.5q0-15.1 8.6-23.7 8.7-8.7 23.4-8.7 17.2 0 27.6 12.1 10.6 12.1 10.6 32.2v76.7h-32.4v-73.4q0-9.3-5-14.3-4.7-5.2-13.6-5.2-8.6 0-13.4 5.2-4.7 5-4.7 14.3z"/>
        <g class="egg-dots">
          <circle cx="465.5" cy="24.5" r="14.5"/>
          <circle cx="494.5" cy="24.5" r="14.5"/>
          <circle cx="523.5" cy="24.5" r="14.5"/>
          <circle cx="436.5" cy="53.5" r="14.5"/>
          <circle cx="523.5" cy="53.5" r="14.5"/>
          <circle cx="552.5" cy="53.5" r="14.5"/>
          <circle cx="523.5" cy="82.5" r="14.5"/>
          <circle cx="552.5" cy="82.5" r="14.5"/>
          <circle cx="494.5" cy="111.5" r="14.5"/>
          <circle cx="523.5" cy="111.5" r="14.5"/>
          <circle cx="465.5" cy="140.5" r="14.5"/>
          <circle cx="494.5" cy="140.5" r="14.5"/>
          <circle cx="436.5" cy="169.5" r="14.5"/>
          <circle cx="465.5" cy="169.5" r="14.5"/>
          <circle cx="494.5" cy="169.5" r="14.5"/>
          <circle cx="523.5" cy="169.5" r="14.5"/>
          <circle cx="552.5" cy="169.5" r="14.5"/>
        </g>
      </svg>
    </a>
    <nav class="footer-links" aria-label="Project links">
      <a class="u-link" href="https://github.com/viskasssssss/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>GitHub</a>
      <a class="u-link" href="https://crates.io/crates/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.7 20.1 7 12 11.3 3.9 7ZM3.55 7.6 11.45 12.15V20.9L3.55 16.35ZM20.45 7.6 12.55 12.15V20.9L20.45 16.35Z"/></svg>Crates.io</a>
      <a class="u-link" href="https://docs.rs/bin2" target="_blank" rel="noopener noreferrer"><svg class="u-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m22.903 11.728-4.528-1.697V4.945a1.69 1.69 0 0 0-1.097-1.58l-4.687-1.757a1.668 1.668 0 0 0-1.186 0L6.717 3.366a1.687 1.687 0 0 0-1.097 1.58v5.085l-4.528 1.697A1.69 1.69 0 0 0 0 13.308v5.16c0 .638.36 1.224.933 1.51l4.687 2.344a1.68 1.68 0 0 0 1.51 0L12 19.884l4.87 2.438a1.68 1.68 0 0 0 1.51 0l4.687-2.344a1.69 1.69 0 0 0 .933-1.51v-5.16c0-.703-.436-1.331-1.097-1.58zm-6.122-1.66-3.984 1.496V8.367l3.984-1.734zM7.22 4.88 12 3.09l4.781 1.79v.028L12 6.848l-4.781-1.94Zm3.937 13.645-3.984 1.992V16.81l3.984-1.818zm0-5.25-4.781 1.94-4.781-1.94v-.028l4.781-1.79 4.781 1.79zm11.25 5.25-3.984 1.992V16.81l3.984-1.818zm0-5.25-4.781 1.94-4.781-1.94v-.028l4.781-1.79 4.781 1.79z"/></svg>docs.rs</a>
    </nav>
    <p class="footer-note">Built for the Rust community. Dual-licensed under Apache-2.0 and MIT.</p>
  </div>
</footer>

<div class="sr-only" id="srStatus" role="status" aria-live="polite"></div>`
