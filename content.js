/* All page content lives here. The design is in index.html and does not need to change.
   uses:   home | mattress | rug | bedding | sofas
   noDeadline: materials for which a law is worth knowing but its date is not a deadline
   check:  "official" = read in the official text or on the authority's own page
           "secondary" = taken from trade press, a law firm or an industry body */
window.CONTENT = {
  updated: "2026-12-30",
  first: "2026-12-29",   /* date of the first issue: nothing is marked "New" in it */

  uses: { home: "Home textiles", mattress: "Mattresses", rug: "Rugs", bedding: "Duvets and pillows", sofas: "Sofas and armchairs" },

  /* ------------------------------------------------ MATERIAL GROUPS: what people choose at the top.
     name = full label, short = used in running text, uses = product categories */
  materials: [
    { id: "polyester", name: "Polyester", uses: ["home", "mattress", "rug", "bedding", "sofas"] },
    { id: "foam", name: "Foam", uses: ["mattress", "bedding", "sofas"] },
    { id: "cotton", name: "Cotton", uses: ["home", "mattress", "rug", "bedding", "sofas"] },
    { id: "pp", name: "Polypropylene", uses: ["mattress", "rug", "sofas"] },
    { id: "synth", name: "Other synthetics (polyamide, elastane, acrylic)", short: "Other synthetics", uses: ["home", "rug", "sofas"] },
    { id: "bast", name: "Bast and other plant fibres (jute, linen, hemp, coir, sisal)", short: "Bast fibres", uses: ["home", "rug", "sofas"] },
    { id: "mmcf", name: "MMCF", uses: ["home", "mattress", "rug", "bedding"] },
    { id: "down", name: "Down and feather", uses: ["bedding", "sofas"] },
    { id: "wool", name: "Wool", uses: ["home", "mattress", "rug", "bedding", "sofas"] },
    { id: "leather", name: "Leather", uses: ["rug", "sofas"] }
  ],

  /* ------------------------------------------------ OVERVIEW: the current situation, one entry per material group
     facts: [what, value, change or status, date or note]   up/down/flat colours follow the first word of the third field
     chart: a short history, only where the figures come from one source
     raw:   main raw materials, for materials made from chemicals or pulp */
  overview: [
    { mat: "polyester", checked: "2026-12-29", status: "Growing, higher cost",
      facts: [
        ["World production", "82.5 million t", "Up 6% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange"] }],
        ["Price, staple fibre in China", "7,734 yuan per tonne (€1.08 per kg)", "Down 15% since October", "CEIC, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["CEIC, Zhengzhou exchange"], note: "Futures price" }],
        ["Largest producer", "China, over 65%", "High dependence", "ITMF via Fashionating World, 2024", { t: "year", next: "2027-01-25", by: ["ITMF figures, Fashionating World"] }],
        ["Used in home textiles", "About 18%", "15 million t a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange"], note: "Read from a chart" }],
        ["Recycled share", "12%", "Flat", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange"], note: "97% from bottles" }]],
      chart: { title: "World production, million t", data: [["2023", 71], ["2024", 77.7], ["2025", 82.5]] },
      now: "Polyester is the largest fibre by far, at 59% of all fibre, and it keeps growing. Virgin supply is plentiful, but raw material costs have swung since the Strait of Hormuz was closed in March, and the price peaked in October 2026. Recycled polyester comes almost entirely from bottles. Fibre recycled from old textiles is still scarce, and large purchase deals have proved fragile.",
      raw: "Polyester is made from about 73% PTA and 27% MEG by weight, both mostly from oil. In China, part of the MEG is made from coal.",
      watch: ["Whether the new recycling plant in India starts as planned", "Duty reviews in Indonesia, which change the cost by country of origin", "EU ecodesign rules for textiles: consultation open until 9 March 2027"],
      src: [["ITMF figures, Fashionating World", "https://www.fashionatingworld.com/new1-2/the-polyester-pipeline-why-the-world-still-weaves-through-china"], ["Textile Exchange", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["CEIC, Zhengzhou exchange", "https://www.ceicdata.com/en/china/zhengzhou-commodity-exchange-commodity-futures-settlement-price-daily/cn-settlement-price-zce-polyester-staple-fiber-1st-month"], ["Polyestertime", "https://www.polyestertime.com/polyester-staple-fiber-price-surge/"]] },
    { mat: "foam", checked: "2026-12-29", status: "Ample, but deliveries disrupted in Europe",
      facts: [
        ["Production, Asia-Pacific", "About 2.7 million t", "Up slightly in a year", "IAL Consultants 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["IAL Consultants, Asia"], note: "Our calculation from their totals and shares" }],
        ["Production, Europe, Middle East, Africa", "2 million t", "Flat", "IAL Consultants 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["IAL Consultants"] }],
        ["Production, China", "About 1.5 million t", "Largest in Asia", "IAL Consultants 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["IAL Consultants, Asia"], note: "Our calculation from their totals and shares" }],
        ["Price of the raw material TDI, China", "15,767 yuan per tonne (€2.22 per kg)", "Down 3% since 1 December", "SunSirs, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["SunSirs on TDI (in Chinese)"], note: "Reference price" }],
        ["Price of propylene oxide, China", "9,600 yuan per tonne (€1.35 per kg)", "Down 3% since 24 December", "SunSirs, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["SunSirs on propylene oxide"], note: "Main raw material for the polyols in foam" }],
        ["Key chemical TDI", "China, about 55%", "High dependence", "PUdaily, April 2026", { t: "year", next: "2027-07-05", by: ["PUdaily"], note: "Share of world capacity" }],
        ["Recycled share", "No figure", "Unknown", "", { t: "year", next: "2027-07-05", note: "No global data found" }]],
      now: "Flexible polyurethane foam is made close to where it is used, so there is no single world market for it. The chemicals behind it are global, and more than half of the capacity is in China. Demand in Europe is weak, yet some polyol deliveries are uncertain: the low Rhine held up supply from Germany in August, and Covestro expects delays from France from early January 2027. Recycled polyol is available from a few suppliers.",
      raw: "Typical foam is made from about 60–70% polyols and 25–35% TDI by weight, plus a little water and additives. The shares change with density and firmness. Memory foam often uses MDI instead of TDI.",
      watch: ["How long polyol deliveries from Covestro in France are disrupted", "Possible EU duties on mattresses from China and Türkiye in 2027", "California's ban on fibreglass in mattresses and furniture from 1 January 2027", "The UK decision on replacing the open-flame test", "Share of recycled polyol that suppliers can offer without losing durability"],
      src: [["SunSirs on TDI (in Chinese)", "https://tdi.100ppi.com/kx/"], ["SunSirs on propylene oxide", "https://www.sunsirs.com/uk/prodetail-438.html"], ["IAL Consultants, Asia", "https://news.ialconsultants.com/post/asia-pacific-s-growing-polyurethane-production-china-at-the-forefront"], ["PU Magazine", "https://www.pu-magazine.com/pu/news/meldungen/20250630_IAL.php"], ["IAL Consultants", "https://news.ialconsultants.com/post/the-evolving-landscape-of-rigid-and-flexible-polyurethane-foams-in-emea"], ["PUdaily", "https://www.pudaily.com/news/64354/the-global-south-pivot-decoding-chinas-pu-export-surge"], ["PUdaily on the Rhine", "https://www.pudaily.com/news/66210/falling-rhine-water-levels-prompt-covestro-to-declare-force-majeure-on-polyether"], ["Everchem on Covestro", "https://everchem.com/covestro-force-majeure-in-europe/"]] },
    { mat: "cotton", checked: "2026-12-29", status: "Tightening, prices up",
      facts: [
        ["World crop 2026/27", "25.2 million t", "Down 5% in a year", "USDA forecast, 10 Dec 2026", { t: "forecast", at: "2026-12-10", next: "2027-01-18", by: ["USDA"] }],
        ["World stocks, end of 2026/27", "14.7 million t", "Down 9% in a year", "USDA forecast, 10 Dec 2026", { t: "forecast", at: "2026-12-10", next: "2027-01-18", by: ["USDA"] }],
        ["Price, New York futures", "83 US cents per lb (€1.71 per kg)", "Up 29% in a year", "Trading Economics, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["Trading Economics"] }],
        ["Used in home textiles", "About 16%", "4 million t a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Read from a chart" }],
        ["Certified share", "37%", "Up from 35% a year earlier", "Textile Exchange 2026, data for 2024/25", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "New cotton grown under a scheme: Better Cotton and equivalents 24%, regenagri 8%, organic 3%, Cotton made in Africa 2%, US Cotton Trust Protocol 2%. Some cotton counts under two schemes" }],
        ["Recycled share", "1%", "Very low", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }]],
      chart: { title: "World crop, million t", data: [["19/20", 25.7], ["20/21", 24.7], ["21/22", 24.9], ["22/23", 25.2], ["23/24", 24.5], ["24/25", 26], ["25/26", 26.5], ["26/27", 25.2]] },
      now: "The crop is smaller than last year, mainly because of drought in India, and stocks are heading for their lowest level in more than ten years. Prices are about 29% higher than a year ago, although they eased in December. India, normally a large supplier, now has to import more.",
      watch: ["India's 11% import duty, which returns after 31 December unless the waiver is extended", "The next US crop report around 12 January", "Proof of origin for goods sold in the USA"],
      src: [["USDA", "https://www.fas.usda.gov/data/cotton-world-markets-and-trade-12102026"], ["Report summary", "https://www.csfae.cn/en/a/5763/"], ["Trading Economics", "https://tradingeconomics.com/commodity/cotton"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"]] },
    { mat: "pp", checked: "2026-12-29", status: "Plenty of capacity, prices up",
      facts: [
        ["World fibre production", "3.3 million t", "Up 3% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Price, China", "8,585 yuan per tonne (€1.20 per kg)", "Up 39% in a year", "Trading Economics, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["Trading Economics"] }],
        ["China's polymer capacity", "49.2 million t", "Up 71% since 2020", "Rhodium Group 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["Rhodium Group"] }],
        ["Recycled share", "0.4%", "Very low", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }]],
      chart: { title: "World fibre production, million t", data: [["2021", 3], ["2022", 3.1], ["2023", 3.1], ["2024", 3.2], ["2025", 3.3]] },
      now: "There is more than enough capacity, above all in China, yet the price is about 39% higher than a year ago, because the closure of the Strait of Hormuz in March made raw material expensive. It eased by about 3% in December. In Europe the low Rhine and a strike in France disrupted deliveries in autumn 2026. For rugs, China and Türkiye supply most machine-made carpets. Almost no recycled material goes into fibre.",
      raw: "Polypropylene fibre is made almost 100% from propylene, a gas that comes mostly from oil refining and petrochemical plants. Colour and additives make up the small rest.",
      watch: ["Whether prices keep easing in early 2027", "Whether plants in Germany and France deliver normally again", "Plant closures in Japan, Southeast Asia and Europe", "US duties on rugs, which differ by country"],
      src: [["Trading Economics", "https://tradingeconomics.com/commodity/polypropylene"], ["Rhodium Group", "https://rhg.com/wp-content/uploads/2026/11/Chinas-Chemicals-Capacity-Buildout.pdf"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Bioplastics News", "https://bioplasticsnews.com/2026/11/25/force-majeure-who-declared-who-recovered-who-remains-affected/"], ["Bioplastics News on the strike", "https://bioplasticsnews.com/2026/12/01/strike-shuts-down-french-petrochemical-complex/"]] },
    { mat: "synth", checked: "2026-12-29", status: "Ample, mostly for rugs and stretch covers",
      facts: [
        ["Polyamide, world production", "7.3 million t", "Up 4% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Price, polyamide yarn in China", "16,950 yuan per tonne (€2.38 per kg)", "Up 0.6% since 21 December", "SunSirs, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["SunSirs on polyamide"] }],
        ["Polyamide used in home textiles", "About 22%", "1.6 million t a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Read from a chart" }],
        ["Elastane, world production", "1.6 million t", "1% of all fibres", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Acrylic, world production", "Just under 1.6 million t", "Slowly declining", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Recycled share", "3%", "Slow growth", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Polyamide. Elastane 3.4%, acrylic 1%" }]],
      chart: { title: "World polyamide production, million t", data: [["2020", 5.4], ["2021", 5.9], ["2022", 6.2], ["2023", 6.7], ["2024", 7], ["2025", 7.3]] },
      now: "Polyamide, also called nylon, is the hard-wearing fibre in many carpets. Elastane gives stretch to sofa covers, usually as a few percent of the fabric, but even that makes recycling harder. Acrylic goes into blankets and some carpets, and its market is shrinking. China has about 55% of polyamide 6 capacity, more than the market needs.",
      raw: "Polyamide 6 is made from caprolactam, which comes from oil. Elastane is by definition at least 85% polyurethane.",
      watch: ["New plants that recycle polyamide from textiles", "Ways to separate elastane from other fibres", "Oil prices and the Strait of Hormuz"],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["SunSirs on polyamide", "https://www.sunsirs.com/uk/prodetail-911.html"], ["Polyestertime on polyamide", "https://www.polyestertime.com/global-nylon-6-and-nylon-66-market/"]] },
    { mat: "bast", checked: "2026-12-29", status: "Jute restricted, linen growing, hemp scarce",
      facts: [
        ["Jute, world production", "2.9 million t (FAO), 3.7 million t (Textile Exchange)", "Down 5% in a year (FAO)", "FAO via PACRA, 2024/25; Textile Exchange 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["PACRA jute study", "Textile Exchange 2026"], note: "Textile Exchange uses FAO data for 2024" }],
        ["Jute, crop in India 2026/27", "1.75 million t (government), about 1.6 million t (trade)", "Up 3% in a year (government)", "Government of India, 26 Nov 2026; W. G. Clasen, 30 Nov 2026", { t: "forecast", at: "2026-11-26", next: "2027-03-15", by: ["Government of India, crop estimates", "W. G. Clasen on jute prices"], note: "Estimates. The government figure includes mesta" }],
        ["Price, raw jute in India", "14,900 rupees per 100 kg (€1.48 per kg)", "Up 13% in two months", "W. G. Clasen, 30 Nov 2026", { t: "price", at: "2026-11-30", next: "2027-01-11", by: ["W. G. Clasen on jute prices"] }],
        ["Linen, area in Western Europe", "222,600 hectares", "Up 11% in a year", "Flax-linen alliance, 2026", { t: "year", next: "2027-07-05", by: ["Flax-linen alliance"] }],
        ["Price, linen long fibre", "€5.92 per kg", "Up 9% in a year", "Flax-linen alliance, October 2026", { t: "price", at: "2026-10-31", next: "2027-03-31", by: ["Flax-linen alliance"] }],
        ["Linen, world production", "0.3 million t", "0.2% of all fibres", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Hemp, world production", "0.4 million t", "Small market", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "All fibre uses. Based on FAO data for 2024" }]],
      chart: { title: "World jute production (FAO), million t", data: [["22/23", 3.3], ["23/24", 3.1], ["24/25", 2.9]] },
      now: "Jute depends on Bangladesh and India, and trade between them is getting harder: Bangladesh controls raw jute exports and India has raised its duties. Raw jute in India keeps getting more expensive. Linen comes mainly from northern France, Belgium and the Netherlands, where the growing area has reached another record. Hemp is widely grown, but few plants can turn it into yarn.",
      watch: ["Bangladesh's export rules for raw jute", "Yield and quality of the 2026 flax harvest", "New lines that make hemp ready for spinning"],
      src: [["Flax-linen alliance", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory"], ["W. G. Clasen on jute prices", "https://www.wgc.de/media/pages/produkte/jute/67a7631d94-1796133984/en_jute-marketreport_11.2026.pdf"], ["PACRA jute study", "https://www.pacra.com/view/storage/app/Jute%20sector%20report%202026_1791874313.pdf"], ["Safilin on flax", "https://www.safilin.fr/2026-flax-harvest/?lang=en"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Government of India, crop estimates", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2342093&lang=1&reg=3"]] },
    { mat: "down", checked: "2026-12-29", status: "Balanced, prices down",
      facts: [
        ["World production", "0.70 million t", "Up 5% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Price, white duck down in China", "About 400 yuan per kg (€56 per kg)", "Down 19% since June", "Longbridge, 21 Dec 2026", { t: "price", at: "2026-12-21", by: ["Longbridge"] }],
        ["Largest producer", "China, over 80%", "High dependence", "FOUR PAWS, May 2026", { t: "year", next: "2027-07-05", by: ["FOUR PAWS"], note: "Estimate" }],
        ["Certified share", "13%", "Up from 11% in 2024", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "New down, Responsible Down Standard (RDS)" }],
        ["Recycled share", "1%", "Very low", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }]],
      chart: { title: "World production of new down, million t", data: [["2021", 0.57], ["2022", 0.6], ["2023", 0.63], ["2024", 0.66], ["2025", 0.69]] },
      now: "Down is a by-product of duck and goose meat, so supply follows meat production and not bedding demand. China makes over 80% of it. Prices have fallen by about a fifth since June. The share certified to the RDS standard grew to 13% in 2025, and bird flu is active in Hungary, one of the certified sources.",
      watch: ["Bird flu in Hungary and Poland this winter", "Whether the price drop reaches duvet and pillow quotes", "China's new rules for fillings, in force since July 2026"],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Longbridge", "https://longbridge.com/en/topics/45920183"], ["FOUR PAWS", "https://media.4-paws.org/5/c/9/f/5c9fb9af9159e86197ddd66dc5a2487be12db774/2026-05_Down-Industry-Factsheet.pdf"]] },
    { mat: "mmcf", checked: "2026-12-29", status: "Growing, both viscose and lyocell",
      facts: [
        ["World production", "9.1 million t", "Up 8% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Including acetate" }],
        ["Of which viscose", "7.2 million t", "Up 7% in a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Of which lyocell", "0.5 million t", "6% of all MMCF", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Viscose used in home textiles", "About 6%", "0.4 million t a year", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Read from a chart" }],
        ["Lyocell capacity in China", "1.15 million t", "Growing", "CCFGroup, 23 Jul 2026", { t: "year", next: "2027-01-25", by: ["CCFGroup on lyocell"], note: "Expected for end of 2026" }],
        ["Price, viscose staple fibre in China", "14,360 yuan per tonne (€2.01 per kg)", "Down 3% since late November", "SunSirs, 29 Dec 2026", { t: "price", at: "2026-12-29", by: ["SunSirs on viscose"] }],
        ["Certified share", "65–70%", "Flat", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Certified or controlled wood, FSC or PEFC" }],
        ["Recycled share", "1.5%", "Up from 1.1% in 2024", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }]],
      chart: { title: "World production, million t", data: [["2022", 7.4], ["2023", 7.9], ["2024", 8.4], ["2025", 9.1]] },
      now: "MMCF stands for man-made cellulosic fibres: viscose, lyocell and modal, mostly made from wood pulp. Viscose is by far the largest and grew by 7% in 2025. China makes about 60% of it. In lyocell, Chinese producers keep adding lines, while Lenzing closes two older European sites. The main risk is the origin of the wood behind the pulp.",
      raw: "The finished fibre is almost 100% cellulose from dissolving pulp, which is mostly made from wood. Making 1 kg of viscose also takes about 0.5–0.8 kg of caustic soda, which does not stay in the fibre. Lyocell uses a solvent that is largely recovered.",
      watch: ["Closure of Lenzing's site in Heiligenkreuz at the end of 2026", "Pulp origin, after new reports on Indonesian forests", "Trials with straw and textile waste instead of wood"],
      src: [["SunSirs on viscose", "https://www.sunsirs.com/uk/prodetail-1017.html"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["CCFGroup on lyocell", "https://www.ccfgroup.com/newscenter/newsview.php?Class_ID=D00000&Info_ID=2026072330092"], ["CCFGroup on viscose", "https://viscose.ccfgroup.com/2025/disp.php?id=2865"], ["Changing Markets on chemicals", "https://changingmarkets.org/wp-content/uploads/2023/10/CHANGING_MARKETS_DIRTY_FASHION_REPORT_SPREAD_WEB.pdf"]] },
    { mat: "wool", checked: "2026-12-29", status: "Shrinking, prices up",
      facts: [
        ["World production, greasy", "1.8 million t", "Down 4% since 2020", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Used in home textiles", "About 36%", "Rugs, upholstery, blankets", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Read from a chart" }],
        ["Price, fine wool in Australia", "A$17.60 per kg (€10.52 per kg)", "Up 14% in a year", "Australian Wool Innovation, 16 Dec 2026", { t: "price", at: "2026-12-16", by: ["Australian Wool Innovation"] }],
        ["Price, coarse wool in New Zealand", "NZ$5.59 per kg (€2.79 per kg)", "Down 3% in two weeks", "Fusca indicator, 17 Dec 2026", { t: "price", at: "2026-12-17", by: ["Fusca indicator"] }],
        ["Largest producers", "China 20%, Australia 16%", "Spread over many countries", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }],
        ["Certified share", "5%", "Up from 4.7% in 2024", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "New wool, mostly Responsible Wool Standard (RWS)" }],
        ["Recycled share", "8%", "Flat", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"] }]],
      chart: { title: "World production, million t greasy", data: [["2000", 2.27], ["2005", 2.21], ["2010", 1.99], ["2015", 2.05], ["2020", 1.86], ["2025", 1.78]] },
      now: "Wool is a small and shrinking market. Production in 2025 was about 4% lower than in 2020. Australia leads in fine wool for clothing. The coarser wool used in rugs comes mainly from New Zealand, the UK and China, and its price in New Zealand has more than doubled since 2022 because flocks shrank. No other natural fibre is recycled as much.",
      watch: ["Coarse wool prices at the New Zealand auctions", "The switch from the RWS certificate to the new Materials Matter Standard during 2027", "Washable wool without a plastic coating, still in research"],
      src: [["Fusca indicator", "https://www.fusca.co.nz/"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Australian Wool Innovation", "https://www.wool.com/market-intelligence/weekly-price-reports/20262027/week-25-december-2026/"], ] },
    { mat: "leather", checked: "2026-12-29", status: "Ample raw hides",
      facts: [
        ["Raw cattle hides", "9.5 million t", "68% of all hides", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Based on FAO data for 2024" }],
        ["All hides and skins", "14 million t", "Up 10% since 2020", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Based on FAO data for 2024" }],
        ["Hides not used for leather", "30–40%", "High", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-10-15", by: ["Textile Exchange 2026"], note: "Estimate" }],
        ["Price, US dairy cow hide", "$7 to $7.50 each (€6.56–7.02 each)", "Very low", "USDA, 28 Dec 2026", { t: "price", at: "2026-12-28", by: ["USDA hide report"] }],
        ["Largest source", "China 16%", "Spread over many countries", "Textile Exchange 2026, data for 2025", { t: "year", next: "2027-07-05", by: ["Textile Exchange 2026"], note: "Share of cattle hides. Based on FAO data for 2024" }],
        ["Recycled share", "No figure", "Unknown", "", { t: "year", next: "2027-07-05", note: "No global data found" }]],
      now: "Hides are a by-product of beef and dairy, so supply does not follow demand for leather. Raw hides are plentiful and cheap, and about a third are never made into leather. The value is added in tanning, where Italy, Brazil and China are large. The EU took leather out of its deforestation law in September 2026, which lowers the paperwork but not the questions about origin.",
      watch: ["Chrome-free tanning, which is moving from research to supply", "Closure of 198 tanneries in southern India since December 2026", "EU ecodesign rules for furniture, planned for 2028", "Customer questions on deforestation, even without the EU duty"],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Refashion, FAO shares", "https://pro.refashion.fr/en/resource/practical-guide/leather"], ["USDA hide report", "https://www.ams.usda.gov/mnreports/ams_3641.pdf"]] }
  ],

  /* ------------------------------------------------ SOURCING: one row per fibre or material. mat = material group */
  /* what each material is used for, share of world production in percent (modelled by Textile Exchange, read from its charts). Without shares: only a text */
  endUses: [
    { mat: "polyester", shares: { home: 18, clothing: 36, technical: 44, bags: 2 }, home: "Carpets, curtains, bedding, furnishings", other: "Technical: car textiles, hygiene products, filters, building" },
    { mat: "foam", home: "Mattresses, furniture and cushions", other: "Also seats in cars and other transport", by: ["IAL Consultants, 2026", "https://news.ialconsultants.com/post/the-evolving-landscape-of-rigid-and-flexible-polyurethane-foams-in-emea"] },
    { mat: "cotton", shares: { home: 16, clothing: 62, technical: 21, bags: 1 }, home: "Bed linen, towels, carpets", other: "Technical: medical and hygiene products" },
    { mat: "pp", home: "Carpets and rugs, furnishings", other: "Technical, growing: hygiene products, filters, packaging, car textiles" },
    { mat: "synth", label: "Polyamide", shares: { home: 22, clothing: 29, technical: 48, bags: 1 }, home: "Mostly carpets, some upholstery", other: "Technical: car textiles, fishing nets, ropes, airbags" },
    { mat: "bast", home: "Carpets and rugs, towels, curtains", other: "Mostly technical uses: ropes, insulation, car parts" },
    { mat: "mmcf", label: "Viscose", shares: { home: 6, clothing: 51, technical: 41, bags: 2 }, home: "Bed linen, curtains, upholstery", other: "Technical: wipes, hygiene and medical products" },
    { mat: "down", home: "Duvets and pillows, the largest use", other: "Also jackets and sleeping bags" },
    { mat: "wool", shares: { home: 36, clothing: 47, technical: 16, bags: 1 }, home: "Carpets, rugs, upholstery, blankets", other: "Technical: insulation, acoustic products" },
    { mat: "leather", shares: { home: 11, clothing: 6, technical: 15, bags: 31, unused: 37 }, home: "Furniture", other: "Technical: mainly car interiors" }
  ],

  sourcing: [
    {
      id: "polyester", next: "2027-01-25", name: "Polyester", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      volume: "82.5 million t of fibre", measure: "Share of polyester capacity for all uses, estimate",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Polyestertime, May 2026", ["Polyestertime"]] },
      shares: [["China", 62.5, "60–65%"], ["India", 7.5, "7–8%"], ["Vietnam, Indonesia, Thailand", 6.5, "6–7%"], ["Türkiye", 3.5, "3–4%"], ["EU", 2.5, "2–3%"], ["USA", 2.5, "2–3%"]], leadLabel: "China, 60–65%",
      concentration: "High", supply: "Ample", supplyNote: "Plenty of virgin fibre. Textile-to-textile recycled fibre is scarce.",
      made: "China leads by far. India follows with about 7–8% of world capacity, Vietnam, Indonesia and Thailand together with 6–7%, and Türkiye with 3–4%.",
      processed: "Yarn and fabric are made in the same countries. In 2024, 95% of new polyester fibre and filament equipment went to China.",
      limits: "Recycled polyester reached 9.7 million t in 2025, but 97% of it came from plastic bottles. Trade duties are splitting the market by country.",
      quality: "Partial", qualityNote: "The shares are estimates. For China, the machinery association ITMF says over 65% of production (2024) and Polyestertime 60–65% of capacity (2026).",
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["ITMF figures, Fashionating World", "https://www.fashionatingworld.com/new1-2/the-polyester-pipeline-why-the-world-still-weaves-through-china"], ["Polyestertime", "https://www.polyestertime.com/global-polyester-market/"]]
    },
    {
      id: "foam", next: "2027-07-05", name: "Foam", uses: ["mattress", "bedding", "sofas"],
      volume: "3.6 million t of TDI capacity", measure: "Share of TDI capacity, the key chemical for flexible foam",
      from: { vol: ["PUdaily, April 2026", ["PUdaily"]], bar: ["PUdaily, April 2026", ["PUdaily"]] },
      shares: [["China", 55]], leadLabel: "China, about 55%",
      concentration: "High", supply: "Ample", supplyNote: "Overcapacity in China, but very few TDI producers elsewhere.",
      made: "The chemicals decide the sourcing risk: China has about 46% of world MDI capacity, 55% of TDI and 60% of polyols.",
      processed: "Foam is bulky and expensive to ship, so blocks are normally made near the mattress or sofa factory.",
      limits: "TDI plants outside China have closed or cut output, including at BASF and Tosoh. An outage at one large site moves prices worldwide.",
      quality: "Partial", qualityNote: "Another industry report puts China's TDI share at about 45%. China makes about 1.5 million t of flexible foam a year. Other countries are not published separately.",
      src: [["PUdaily", "https://www.pudaily.com/news/64354/the-global-south-pivot-decoding-chinas-pu-export-surge"], ["Tianxia Gongchang", "https://faxiangongchang.com/en/reports/china-mdi-polyurethane-2026"], ["IAL Consultants", "https://news.ialconsultants.com/post/asia-pacific-s-growing-polyurethane-production-china-at-the-forefront"]]
    },
    {
      id: "cotton", next: "2027-01-18", name: "Cotton", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      volume: "25.2 million t (2026/27)", measure: "Share of growing, 2026/27",
      from: { vol: ["USDA forecast, 10 Dec 2026", ["USDA"]], bar: ["USDA forecast, 10 Dec 2026", ["USDA"]] },
      shares: [["China", 29.3], ["India", 19.4], ["Brazil", 16.4], ["USA", 10.9], ["Pakistan", 4.3], ["Australia", 3.2], ["Uzbekistan", 2.9], ["Türkiye", 1.8]], leadLabel: "China 29%",
      concentration: "Medium", supply: "Tightening", supplyNote: "World stocks are heading for their lowest level in more than a decade.",
      made: "China, India, Brazil and the USA grow about three quarters of the world's cotton. Pakistan and Türkiye grow less than they use.",
      processed: "China, India, Pakistan, Bangladesh, Vietnam and Türkiye. Bangladesh grows only about 0.1% of world cotton but imports about 1.6 million t a year.",
      limits: "The December forecast was cut to about 25.2 million t, mainly because of drought and lost area in Maharashtra, India.",
      quality: "Good", qualityNote: "Official US figures from December 2026, updated every month.",
      src: [["USDA", "https://www.fas.usda.gov/data/cotton-world-markets-and-trade-12102026"], ["USDA December report, summary", "https://www.csfae.cn/en/a/5763/"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"]]
    },
    {
      id: "pp", next: "2027-07-05", name: "Polypropylene", uses: ["mattress", "rug", "sofas"],
      volume: "3.3 million t of fibre", measure: "Share of world capacity for basic chemicals and plastics",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Rhodium Group, November 2026", ["Rhodium Group"]] },
      shares: [["China", 45]], leadLabel: "China, over 45%",
      concentration: "Medium", supply: "Ample, but costly", supplyNote: "China keeps adding capacity, yet prices are up 39% in a year.",
      made: "China had 49.2 million t of polymer capacity in 2025. Fibre uses only a small part of all polypropylene.",
      processed: "For rugs, China and Türkiye matter most. Türkiye had 24.8% of world machine-made carpet exports in 2025, second to China.",
      limits: "Volume is not the problem, cost is: raw material pushed the price up in 2026. Plants in Japan and Southeast Asia run far below capacity, so regional suppliers may close.",
      quality: "Weak", qualityNote: "No current country share was found for polypropylene alone, so the bar covers all basic chemicals and plastics. Argus expects China to reach almost half of world polypropylene capacity by 2034.",
      src: [["Rhodium Group", "https://rhg.com/wp-content/uploads/2026/11/Chinas-Chemicals-Capacity-Buildout.pdf"], ["Kohan Textile Journal", "https://kohantextilejournal.com/the-best-turkish-carpet-brands/"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Argus on polypropylene", "https://www.argusmedia.com/en/news-and-insights/market-opinion-and-analysis-blog/future-of-chinese-polypropylene-market-outlook"]]
    },
    {
      id: "synth", next: "2027-07-05", name: "Other synthetics", uses: ["home", "rug", "sofas"],
      volume: "Polyamide 7.3, elastane 1.6, acrylic 1.6 million t", measure: "Share of polyamide 6 capacity, estimate",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Polyestertime, May 2026", ["Polyestertime on polyamide"]] },
      shares: [["China", 55], ["Rest of Asia", 20], ["Europe", 15], ["North America", 10]], leadLabel: "China, about 55%",
      concentration: "High", supply: "Ample", supplyNote: "China has more polyamide capacity than the market needs.",
      made: "China leads in polyamide and elastane. Carpet yarn from polyamide is also made in Europe and North America.",
      processed: "Carpet yarn goes to carpet makers in the USA and Europe. Elastane is wrapped or knitted in small amounts into cotton and polyester fabrics.",
      limits: "Costs follow oil. Too much capacity keeps margins low, so plants outside China may close.",
      quality: "Weak", qualityNote: "The capacity shares are rounded estimates from one trade source and include plastics. No reliable country data was found for fibre alone.",
      src: [["Polyestertime on polyamide", "https://www.polyestertime.com/global-nylon-6-and-nylon-66-market/"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Menacovering on Aquafil", "https://menacovering.com/aquafil-carpet-yarns-econyl-growth"]]
    },
    {
      id: "jute", next: "2027-07-05", mat: "bast", name: "Jute", fx: ["2026-11-30"], uses: ["home", "rug"],
      volume: "2.9 million t", measure: "Share of production",
      from: { vol: ["FAO via PACRA, 2024/25", ["PACRA jute study 2026"]], bar: ["FAO via PACRA, 2024/25", ["PACRA jute study 2026"]] },
      shares: [["Bangladesh", 51.6], ["India", 44.8], ["China", 1.2], ["Pakistan", 1.0]], leadLabel: "Bangladesh 52%",
      concentration: "High", supply: "Restricted", supplyNote: "Bangladesh controls raw jute exports, and India taxes Bangladeshi jute goods.",
      made: "Bangladesh and India together grow about 96% of the world's jute.",
      processed: "Bangladesh exports about 80% of the world's traded jute products. India uses most of its own.",
      limits: "Raw jute has needed export approval in Bangladesh since September 2025. Indian prices halved in July 2026, then rose to 14,900 rupees per 100 kg (€1.48 per kg) by the end of November because mills have low stocks.",
      quality: "Good", qualityNote: "Based on FAO data. For India's 2026/27 crop the government expects 1.75 million t and the trade about 1.6 million t.",
      src: [["PACRA jute study 2026", "https://www.pacra.com/view/storage/app/Jute%20sector%20report%202026_1791874313.pdf"], ["Jute market report, W. G. Clasen", "https://www.wgc.de/media/pages/produkte/jute/67a7631d94-1796133984/en_jute-marketreport_11.2026.pdf"]]
    },
    {
      id: "linen", next: "2027-07-05", mat: "bast", name: "Linen (flax)", uses: ["home", "sofas"],
      volume: "About 0.3 million t", measure: "Share of long flax fibre, the kind used for textiles",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Flax-linen alliance, 2024", ["Flax-linen alliance, figures 2024"]] },
      shares: [["Western Europe", 75]], leadLabel: "Western Europe, three quarters",
      concentration: "High", supply: "Growing", supplyNote: "Third record growing area in a row in 2026, but prices remain high.",
      made: "Northern France, Belgium and the Netherlands. Belarus, Russia, Ukraine and China are smaller sources.",
      processed: "Fibre is separated from the straw close to the fields. Much of the spinning takes place in China and India, with some returning to Europe.",
      limits: "Quality and yield depend on the weather of a single coastal region. Long fibre cost €5.92 per kg in October 2026, 9% more than a year earlier.",
      quality: "Partial", qualityNote: "The growing area is well documented. The share comes from the industry's own alliance. FAO counts all raw flax by weight, and there France alone has 82% (2024). The world volume is an estimate, because no complete global statistics exist.",
      src: [["Alliance for European Flax-Linen & Hemp", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory/flax-linen-and-hemp-economic-observatory-figures-2025"], ["Safilin on the 2026 harvest", "https://www.safilin.fr/2026-flax-harvest/?lang=en"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Flax-linen alliance, figures 2024", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory/2024-flax-hemp-market-figures"], ["FAO statistics", "https://www.fao.org/faostat/en/#rankings/countries_by_commodity"]]
    },
    {
      id: "hemp", next: "2027-07-05", mat: "bast", name: "Hemp", uses: ["home", "rug", "sofas"],
      volume: "About 0.4 million t", measure: "Share of all fibre hemp",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["FAO, 2024", ["FAO statistics, item True hemp"]] },
      shares: [["France", 39.6], ["China", 31.1], ["USA", 8], ["Netherlands", 7.2], ["North Korea", 4.5], ["Australia", 3.7]], leadLabel: "France 40%",
      concentration: "Medium", supply: "Scarce for textiles", supplyNote: "Plenty is grown, but little is processed into yarn.",
      made: "Sources rank it differently. By volume, FAO puts France first with 40% and China second with 31%. By area, China is first, with about 65,000 hectares.",
      processed: "China leads in textile hemp, with about 10,000 hectares. In France only 1,650 of about 24,600 hectares were grown for textiles in 2025. The USA is adding cottonising lines.",
      limits: "The bottleneck is processing: softening and refining the fibre so it can be spun on cotton or linen machines.",
      quality: "Weak", qualityNote: "The world volume is based on FAO data for 2024. Global data is thin, and FAO's figure for China is an estimate. The bar covers hemp for all fibre uses, not only textiles.",
      src: [["Alliance for European Flax-Linen & Hemp", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["FAO statistics, item True hemp", "https://www.fao.org/faostat/en/#rankings/countries_by_commodity"], ["Flax-linen alliance, figures 2024", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory/2024-flax-hemp-market-figures"]]
    },
    {
      id: "down", next: "2027-07-05", name: "Down and feather", fx: ["2026-06-03", "2026-12-21"], uses: ["bedding", "sofas"],
      volume: "0.70 million t", measure: "Share of down production, estimate",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["FOUR PAWS, May 2026", ["FOUR PAWS factsheet"]] },
      shares: [["China", 80]], leadLabel: "China, over 80%",
      concentration: "High", supply: "Balanced", supplyNote: "A by-product of meat, so supply cannot grow on demand.",
      made: "China dominates. Smaller sources with certified supply include Poland, Vietnam, Hungary, Taiwan and Ukraine.",
      processed: "Mostly China, with bedding makers in Central Europe.",
      limits: "In 2025, 13% of new down was certified to the RDS standard, up from 11% the year before. White duck down fell from about 492 yuan per kg (€63 per kg) in early June to about 400 yuan per kg (€56 per kg) in December 2026.",
      quality: "Partial", qualityNote: "Published figures for China run from 70% to over 80%. The price comes from one source.",
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["FOUR PAWS factsheet", "https://media.4-paws.org/5/c/9/f/5c9fb9af9159e86197ddd66dc5a2487be12db774/2026-05_Down-Industry-Factsheet.pdf"], ["Longbridge on prices", "https://longbridge.com/en/topics/45920183"]]
    },
    {
      id: "mmcf", next: "2027-07-05", name: "MMCF", uses: ["home", "mattress", "rug", "bedding"],
      volume: "Viscose, lyocell, modal: 7.9 million t", measure: "Share of viscose production, our calculation",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["CCFGroup, April 2025; Textile Exchange 2026, data for 2025", ["CCFGroup on viscose", "Textile Exchange 2026"]] },
      shares: [["China", 60]], leadLabel: "China, about 60%",
      concentration: "High", supply: "Balanced", supplyNote: "Lyocell capacity is growing fast. Viscose capacity is not.",
      made: "China had 4.9 million t of viscose staple capacity in 2025. India, Indonesia and Austria are the main alternatives.",
      processed: "Spinning and weaving are concentrated in Asia.",
      limits: "Chinese viscose plants ran at nearly 90% in 2024, which leaves little slack. China's lyocell capacity is heading for about 1.15 million t by the end of 2026.",
      quality: "Partial", qualityNote: "China's share is our own calculation: plants for 4.9 million t ran at nearly 90% in 2024 (CCFGroup), against a world production of 7.2 million t in 2025 (Textile Exchange). No reliable country split was found for the wood pulp behind these fibres.",
      src: [["CCFGroup on viscose", "https://viscose.ccfgroup.com/2025/disp.php?id=2865"], ["CCFGroup on lyocell", "https://www.ccfgroup.com/newscenter/newsview.php?Class_ID=D00000&Info_ID=2026072330092"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"]]
    },
    {
      id: "wool", next: "2027-10-15", name: "Wool", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      volume: "1.8 million t greasy", measure: "Share of greasy wool",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]] },
      shares: [["China", 20], ["Australia", 16], ["New Zealand", 6], ["Türkiye", 5]], leadLabel: "China 20%",
      concentration: "Medium", supply: "Slowly declining", supplyNote: "Output fell from 2.3 to 1.8 million t between 2000 and 2025.",
      made: "Australia grows mostly fine wool for clothing. New Zealand and the UK are known for the coarser wool used in rugs.",
      processed: "China is the largest processor of raw wool. India and Türkiye are important for rugs.",
      limits: "Supply is spread over many countries, so the risk is less about one source and more about shrinking flocks.",
      quality: "Good", qualityNote: "Based on wool industry (IWTO) data. About half of all wool comes from countries with small shares, such as South Africa, India and the UK with about 2% each.",
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"]]
    },
    {
      id: "leather", next: "2027-07-05", name: "Leather", uses: ["rug", "sofas"],
      volume: "9.5 million t of cattle hides", measure: "Share of raw cattle hides, based on FAO data for 2024",
      from: { vol: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]], bar: ["Textile Exchange 2026, data for 2025", ["Textile Exchange 2026"]] },
      shares: [["China", 16], ["USA", 12], ["Brazil", 11], ["India", 7], ["Argentina", 5]], leadLabel: "China 16%",
      concentration: "Medium", supply: "Ample", supplyNote: "Hides follow beef production, not leather demand.",
      made: "Raw hides come from the large beef countries: China, the USA, Brazil, India and Argentina.",
      processed: "Tanning happens elsewhere. Italy was the largest exporter of finished bovine leather in 2022–2023, with Brazil and China also large.",
      limits: "The constraint is traceability, not volume. The EU removed leather from its deforestation law in September 2026.",
      quality: "Partial", qualityNote: "Raw hide data is from FAO and calculated from meat production. Refashion, also using FAO data, gives China 19%. Trade data for finished leather is two to three years old.",
      src: [["FAO shares, Refashion", "https://pro.refashion.fr/en/resource/practical-guide/leather"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["OEC trade data", "https://oec.world/en/profile/sitc/leather-84611"]]
    }
  ],

  /* ------------------------------------------------ NEWS
     stream: "innovation" (research, institutes, conferences, pilots) or "business" (market, prices, companies, trade)
     mats:   material ids from the sourcing list, or "all"
     route:  mechanical | chemical | general = also shown in the Recycled tab
     open:   what is still unproven or unknown (leave out if nothing)
     next:   Monitor | Request data | Explore a trial
     added:  date the item was added. Items added in the latest update are marked "New"
     background: true = older than the period, kept because it still matters */
  /* the two groups under Companies. brands = sells to consumers: own shops, or a name consumers know. producers = makes materials or products for other companies. A company that does both stands in both lists */
  companyGroups: {
    brands: ["A.H. Beard", "DFS", "Dunelm", "H&M", "H&M HOME", "Healthcare (MLILY)", "JYSK", "Kuka Home", "La-Z-Boy", "Luolai", "Maisons du Monde", "Man Wah", "Natuzzi", "On", "Pacific Lifestyle", "Romo and Jacaranda", "Sleemon (Xilinmen)", "Somnigroup", "Wayfair", "XXXLutz and Porta"],
    producers: ["Aquafil", "Belysse", "Bonaudo and Siva", "Braskem", "Bremworth", "Carbios and Wankai", "Circulose", "Covestro", "Epoch Biodesign", "Filatex", "Gruber Polstermöbel", "Healthcare (MLILY)", "Hilding Anders", "Huaying", "Hyosung", "Igers", "KPX Chemical", "Kuka Home", "Lenzing", "Loop and Ester Industries", "Man Wah", "Nau Verde", "Next-Gen Leather", "Oriental Weavers", "Pacific Lifestyle", "Polipol", "PureCycle", "Purtiso", "Ravel", "Reju", "Romo and Jacaranda", "Somnigroup", "Spinnova", "Syntetica", "Tarkett", "Trident", "Velogy", "Victoria and Balta", "Welspun", "Westbridge"]
  },

  news: [
    {
      stream: "business", kind: "Supply", company: "Covestro", date: "2026-12-23", region: "Europe", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Covestro warns of late polyol deliveries from France",
      what: "Covestro has declared force majeure on some polyether polyols from Fos-sur-Mer, which means it cannot guarantee deliveries. The supply of a raw material was disrupted. From early January 2027 it expects considerable delays, smaller volumes and interruptions.",
      why: "Polyols are the main raw material of foam. It is worth asking foam producers in Europe now whether they are affected.",
      open: "How long it lasts, how much is missing and which products are affected is not public. Trade press reports it from a letter to customers.",
      next: "Request data", added: "2026-12-30",
      src: [["Everchem, 27 December", "https://everchem.com/covestro-force-majeure-in-europe/"]]
    },
    {
      stream: "business", kind: "Supply", company: "Velogy", date: "2026-12-18", region: "Europe", mats: ["pp"], uses: ["mattress", "rug", "sofas"],
      title: "Month-long strike stopped French polypropylene plant",
      what: "Workers at Velogy in Berre-l'Étang, until May part of LyondellBasell, went on strike on 19 November, and the units were shut down in late November. The site can make 300,000 tonnes of polypropylene a year. On 18 December an agreement was reported, with work to resume that evening.",
      why: "Polypropylene from this site was missing in Europe while deliveries from Germany were uncertain too.",
      open: "No report was found that production is running again. The trade press has seen a letter that declares force majeure to customers from 19 November.",
      next: "Monitor", added: "2026-12-30",
      src: [["Maritima, 18 December (in French)", "https://maritima.fr/actualites/economie/berre-letang/17571/berre-letang-sortie-de-crise-et-fin-de-la-greve-sur-le-site-petrochimique-velogy"], ["Bioplastics News, 1 December", "https://bioplasticsnews.com/2026/12/01/strike-shuts-down-french-petrochemical-complex/"], ["KunststoffWeb (in German)", "https://www.kunststoffweb.de/branchen-news/velogy_streik_legt_standort_berre-l_etang_in_frankreich_lahm_t261576"]]
    },
    {
      stream: "business", kind: "Supply", company: "Braskem", date: "2026-10-13", region: "Europe", mats: ["pp"], uses: ["mattress", "rug", "sofas"],
      title: "Braskem warns of delayed polypropylene deliveries in Europe",
      what: "Braskem declared force majeure on polypropylene in Europe from 13 October, because the low Rhine held up raw materials for its German plants. It planned to fulfil confirmed orders, but possibly late and not in full. The plants in Cologne and Schkopau can make 620,000 tonnes a year together.",
      why: "Polypropylene is used in rugs and in nonwovens for mattresses and sofas.",
      open: "No end had been announced by late November. The reports do not say whether grades for fibre are affected.",
      next: "Monitor", added: "2026-12-30",
      src: [["PlasInsight, 18 October", "https://plasinsight.com/article/4087/EN"], ["Bioplastics News, 25 November", "https://bioplasticsnews.com/2026/11/25/force-majeure-who-declared-who-recovered-who-remains-affected/"]]
    },
    {
      stream: "business", kind: "Supply risk", date: "2026-10-01", region: "Europe", mats: ["foam", "pp"], uses: ["mattress", "rug", "bedding", "sofas"],
      title: "Record low Rhine disrupts chemical transport in Europe",
      what: "At Kaub in Germany, the river's shallowest point, the water fell in August to its lowest level since records began in 1880, and lower still on 1 October. Most tankers could not pass. Covestro and Braskem said they could not guarantee some deliveries of foam chemicals and polypropylene.",
      why: "Raw materials for foam and polypropylene reach some German plants by river, so low water can delay orders.",
      open: "The level was back at 160 cm on 30 December, below the average of 208 cm. On 9 December it was only 75 cm, under the low-water mark of 77 cm.",
      next: "Monitor", added: "2026-12-30",
      src: [["Insurance Journal, August", "https://www.insurancejournal.com/news/international/2026/08/12/881099.htm"], ["Hellenic Shipping News, October", "https://www.hellenicshippingnews.com/rhine-water-levels-fall-to-new-record-low-stalling-fuel-logistics/"], ["German waterways authority, level at Kaub", "https://www.elwis.de/DE/dynamisch/Wasserstaende/Pegeleinzeln:KAUB"], ["Wetter.net, December (in German)", "https://www.wetter.net/wetter-news/niedrigwasser-am-rhein-regen-und-tauwetter-helfen-den-frachtern"]]
    },
    {
      stream: "business", kind: "Supply", company: "Covestro", date: "2026-08-07", region: "Europe", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Low Rhine cuts Covestro's polyol deliveries from Germany",
      what: "On 7 August Covestro declared force majeure on some polyether polyols from Dormagen. Propylene oxide, a key raw material, reaches the site only by ship, and the river was too low. Other plants could not fully replace the missing volume.",
      why: "Polyols are the main raw material of foam for mattresses and sofas.",
      open: "No report was found that the restriction has ended.",
      next: "Monitor", added: "2026-12-30",
      src: [["PUdaily, 8 August", "https://www.pudaily.com/news/66210/falling-rhine-water-levels-prompt-covestro-to-declare-force-majeure-on-polyether"], ["Ecotextile News, August", "https://www.ecotextile.com/2026081964978/radar/rhine-disruption-raises-pu-textile-risks/"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-10-14", mats: ["synth"], uses: ["home", "rug"], label: "Polyamide",
      title: "Natural dyes on polyamide are not automatically greener", access: "free",
      what: "Covers 158 studies on dyeing polyamide with natural dyes.",
      concl: "Natural dyes can bond well to polyamide. But light fastness, repeatability and durability are weak, and the environmental benefit is not proven.",
      why: "Useful when a supplier offers naturally dyed polyamide.",
      open: "Data on cost, toxicity and pilot scale are thin.",
      next: "Monitor", added: "2026-12-29",
      src: [["RSC Advances", "https://doi.org/10.1039/d6ra07080a"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-07-31", mats: ["polyester", "cotton"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Best routes for recycling polyester-cotton blends compared", route: "chemical", access: "free",
      what: "Compares the ways to take polyester and cotton apart: removing the polyester or removing the cotton.",
      concl: "Breaking down the polyester chemically and dissolving the cotton show the strongest potential, above all when the solvent is recovered.",
      why: "Polycotton is common in bed linen and covers.",
      open: "Purity, cotton quality, chemical use and proof at industrial scale are still weak points.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles", "https://doi.org/10.3390/textiles6030092"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-07-23", mats: ["polyester", "cotton", "synth"], uses: ["home", "rug", "sofas"],
      title: "Where PFAS in textiles come from and go", access: "paid",
      what: "Follows PFAS in textiles from production to use and disposal, and compares test methods and ways to remove them.",
      concl: "PFAS escape mainly through factory emissions, wear and wrong disposal. The laboratory method LC-MS/MS is the most reliable test.",
      why: "Background for the PFAS bans under Laws, and for choosing a test method.",
      open: "The long-term health effects of the replacement chemicals are not clear.",
      next: "Monitor", added: "2026-12-29",
      src: [["Environmental Geochemistry and Health", "https://doi.org/10.1007/s10653-026-03320-7"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-07-06", mats: ["synth"], uses: ["home", "sofas"], label: "Elastane",
      title: "How to get elastane out of textile waste", route: "chemical", access: "free",
      what: "Covers chemical and enzyme-based recycling of textiles that contain elastane.",
      concl: "Chemicals can dissolve elastane or break it down without the other fibres, and enzymes can cut specific bonds. Each route still has technical hurdles.",
      why: "A few percent of elastane in a stretch cover is enough to disturb mechanical recycling.",
      open: "The summary does not say which route is closest to industrial use.",
      next: "Monitor", added: "2026-12-29",
      src: [["Resources, Conservation and Recycling (Elsevier)", "https://doi.org/10.1016/j.resconrec.2026.109066"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-05-26", mats: "all", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Digital product passports are little tested in practice", access: "free",
      what: "A systematic review of proposals for how digital product passports should be built.",
      concl: "Most studies describe concepts. Few have tested them at large scale, between companies or over the whole life of a product.",
      why: "The EU is introducing these passports, so the practical questions matter to every supplier.",
      open: "Not specific to textiles or furniture.",
      next: "Monitor", added: "2026-12-29",
      src: [["Digital", "https://doi.org/10.3390/digital6020043"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-05-16", mats: ["mmcf"], uses: ["home", "bedding"], label: "Lyocell",
      title: "What can go wrong in the lyocell process", access: "free",
      what: "Two decades of research on the side reactions between solvent and cellulose when lyocell is made.",
      concl: "Side reactions cannot be avoided. They use up solvent, weaken the cellulose and discolour the fibre, so stabilisers, temperature and pulp quality matter.",
      why: "May help to explain differences in whiteness and strength between suppliers.",
      open: "A review of the chemistry, without data on finished textiles.",
      next: "Monitor", added: "2026-12-29",
      src: [["Cellulose", "https://doi.org/10.1007/s10570-026-07081-5"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-05-12", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Foam without isocyanates: progress and remaining hurdles", access: "free",
      what: "Compares foams made without isocyanates with ordinary polyurethane foam: chemistry, foaming, uses and end of life.",
      concl: "Development has sped up in the last five years, but technical, environmental and cost hurdles remain before these foams can compete.",
      why: "EU rules restrict the use of isocyanates, the key chemicals for today's foam.",
      open: "The summary gives no price or date for foam of mattress quality.",
      next: "Monitor", added: "2026-12-29",
      src: [["Chemical Society Reviews", "https://doi.org/10.1039/d5cs00144g"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-05-11", mats: ["polyester", "synth"], uses: ["home", "rug", "sofas"],
      title: "Textile factories already release microfibres at every step", access: "free",
      what: "Looks at how much microplastic fibre is lost in spinning, weaving, dyeing and finishing, before a product is sold.",
      concl: "Every production step loses fibres. Wastewater from dye houses can hold up to 54,100 microfibres per litre.",
      why: "Losses in the factory are something suppliers can measure and reduce.",
      open: "The summary does not say how well the studies can be compared.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles", "https://doi.org/10.3390/textiles6020061"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-04-09", mats: ["synth"], uses: ["home", "rug"], label: "Polyamide",
      title: "Polyamide recycling: scale and value are the barriers", route: "general", access: "free",
      what: "Covers mechanical, chemical and solvent-based recycling of polyamide, with case studies.",
      concl: "There are technical breakthroughs, but scaling up and getting a high-value product remain the main barriers.",
      why: "Polyamide is a common pile fibre in hard-wearing carpets.",
      open: "It covers car parts as well as textiles, so not everything applies to carpets.",
      next: "Monitor", added: "2026-12-29",
      src: [["Catalysts", "https://doi.org/10.3390/catal16040340"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-03-18", mats: ["leather"], uses: ["sofas"],
      title: "Leathers from plants, fungi and microbes compared", access: "free",
      what: "Compares leather alternatives from plant waste, fungi and microbial cellulose with animal and synthetic leather.",
      concl: "Materials from fungi come close to industrial standards, but strength, water resistance and consistent production remain weak points.",
      why: "Includes named products such as Vegea, Desserto and Piñatex.",
      open: "The focus is on fashion and cars, not on sofas.",
      next: "Monitor", added: "2026-12-29",
      src: [["Materials", "https://doi.org/10.3390/ma19061198"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-03-05", mats: ["polyester", "cotton", "mmcf", "synth", "wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "What limits fibre-to-fibre recycling, fibre by fibre", route: "general", access: "free",
      what: "Covers mechanical, chemical and biological recycling of cotton, polyester, viscose, polyamide and wool, seen from what happens to the fibre.",
      concl: "Mixed waste, fibre blends and loss of quality are the main barriers. Material design, process and policy have to change together.",
      why: "A good starting point: it compares the routes by quality of the recycled fibre and by scale.",
      open: "The summary gives no costs.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles", "https://doi.org/10.3390/textiles6010030"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-03-02", mats: ["polyester", "cotton", "mmcf", "synth", "wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Sorting textile waste by fibre remains a bottleneck", route: "general", access: "free",
      what: "Compares ways to identify fibres in textile waste, from labels and touch to infrared light and AI.",
      concl: "The authors do not see automated sorting established at commercial scale yet, because of mixed materials, limits of the equipment and high cost.",
      why: "Recycling plants need waste of a known fibre, so sorting decides how much they can use.",
      open: "A short review, based on a little over 20 studies.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles", "https://doi.org/10.3390/textiles6010028"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-02-20", mats: ["bast", "cotton"], uses: ["home", "rug", "sofas"],
      title: "Natural fibres: better extraction, but uneven quality", access: "free",
      what: "Covers properties, extraction and treatment of natural fibres, including cotton, jute, hemp and flax.",
      concl: "Newer methods, such as retting with enzymes or microwaves, can raise quality with less impact. Uneven quality, water use and processing cost remain problems.",
      why: "Puts jute, hemp, flax and cotton side by side, also for home furnishing.",
      open: "A broad overview, not a guide to one fibre.",
      next: "Monitor", added: "2026-12-29",
      src: [["RSC Advances", "https://doi.org/10.1039/d5ra09029f"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-02-15", mats: ["bast"], uses: ["home", "rug", "sofas"], label: "Hemp",
      title: "Green solvents could speed up the softening of hemp", access: "paid",
      what: "Compares new solvents for removing the natural glue in hemp with today's chemical and biological methods.",
      concl: "One solvent system kept over 90% of the cellulose and removed nearly all lignin at moderate temperature. Combined methods halved the time.",
      why: "Softening and cleaning the fibre is the bottleneck for textile hemp.",
      open: "Laboratory scale. Cost and common test methods are open.",
      next: "Monitor", added: "2026-12-29",
      src: [["International Journal of Biological Macromolecules (Elsevier)", "https://doi.org/10.1016/j.ijbiomac.2026.150906"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-02-11", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Glycolysis leads the chemical recycling of foam", route: "chemical", access: "free",
      what: "Compares the chemical routes for turning polyurethane foam back into raw materials, and how mature each one is.",
      concl: "Glycolysis is the mature route and can give very pure polyols. Acidolysis is milder and faster. Combinations of the two are now entering industrial use.",
      why: "Shows what is behind the industrial projects Renuva, Circufoam and Recpur.",
      open: "Enzymes and foams designed to be taken apart are still at an early stage.",
      next: "Monitor", added: "2026-12-29",
      src: [["ACS Sustainable Chemistry & Engineering", "https://doi.org/10.1021/acssuschemeng.5c12134"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2025-07-05", mats: ["polyester", "synth"], uses: ["home", "rug", "sofas"],
      title: "Dyes are a bottleneck in recycling synthetic textiles", route: "chemical", access: "free",
      what: "Compares three ways to remove colour from polyester and polyamide waste.",
      concl: "Washing the dye out leaves the polymer intact but may be incomplete. Dissolving cleans better, and chemical breakdown gives material like new.",
      why: "Colour left in the waste limits what the recycled fibre can be used for.",
      open: "Environmental impact and scale are a concern for every method.",
      next: "Monitor", added: "2026-12-29",
      src: [["Waste Management (Elsevier)", "https://doi.org/10.1016/j.wasman.2025.114979"], ["Free manuscript, University of Turin", "https://hdl.handle.net/2318/2086610"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2025-01-21", mats: ["pp", "polyester", "synth"], uses: ["rug"],
      title: "Old carpets as raw material for plastic composites", route: "general", access: "paid",
      what: "Covers the ways to recycle carpets, and studies that mix carpet waste into plastics.",
      concl: "Most parts of a carpet can be recycled, but little is. Pile, backing and latex are different materials bound together.",
      why: "One of the few reviews that cover polypropylene rugs.",
      open: "Much of the background is from Egypt, and the products are plastics, not new rugs.",
      next: "Monitor", added: "2026-12-29",
      src: [["Journal of Thermoplastic Composite Materials", "https://doi.org/10.1177/08927057251316238"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2024-07-20", mats: ["polyester", "cotton", "synth"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Separating cotton, polyester and elastane from blends", route: "chemical", access: "free",
      what: "Explains how to take mixed textiles apart by dissolving or breaking down one fibre at a time.",
      concl: "Mechanical recycling cannot separate fibre blends. Dissolving or chemically breaking down one fibre can.",
      why: "Stretch covers and polycotton bed linen are blends like these.",
      open: "The summary does not compare cost or scale.",
      next: "Monitor", added: "2026-12-29",
      src: [["Sustainability", "https://doi.org/10.3390/su16146206"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2023-11-07", mats: ["polyester", "cotton", "synth", "wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Most textile recycling studies use clean factory waste", route: "general", access: "free",
      what: "Covers mechanical, chemical and biochemical recycling of cotton, wool, polyester, polyamide and acrylic, and how waste is sorted.",
      concl: "Most technologies were tested on factory waste, where fibres and dyes are known. Used textiles could be recycled by chemical and biological routes.",
      why: "Cited about 300 times, so a common reference in this field.",
      open: "From 2023, so newer plants and projects are missing.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textile Research Journal", "https://doi.org/10.1177/00405175231210239"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-29", fx: ["2026-11-13", "2026-12-29"], region: "Global", mats: ["polyester", "pp", "foam", "synth"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Hormuz crisis keeps raw material costs unstable",
      what: "The Strait of Hormuz, a main route for oil and chemicals, was closed in March because of the war with Iran. Polypropylene rose 24% that month. Oil averaged $96 (€87) a barrel in November, far less than in October, and cost about $91 (€85) in late December. Attacks on ships keep it unstable.",
      why: "Polyester, polypropylene, polyamide and foam all start from oil, so quotes may change quickly.",
      open: "Each material reacts differently, and too much capacity in China holds prices down.",
      next: "Monitor", added: "2026-12-29",
      src: [["Polyestertime, 29 December", "https://www.polyestertime.com/oil-prices-us-iran-war-3/"], ["US energy agency EIA via Oil & Gas Journal, 8 December", "https://www.ogj.com/general-interest/economics-markets/news/55423792/eia-brent-to-average-85-bbl-in-2027-as-global-oil-inventories-build"], ["Manufacturing Dive, March", "https://www.manufacturingdive.com/news/manufacturers-brace-price-increases-strait-of-hormuz-closure-oil-petrochemicals/815661/"], ["Textiles Resources, June", "https://www.textilesresources.com/news/crude-linked-cost-surge-reshaping-polyester-staple-fibre-pricing-across-asia/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-17", region: "Global", mats: "all", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Shipping from Asia to Europe costs 15% more in a week",
      what: "A 40-foot container from Shanghai to Rotterdam cost $4,869 (€4,546) in the week of 17 December, and to Genoa $6,670 (€6,227). Drewry points to new surcharges by the shipping lines.",
      why: "Bulky goods such as sofas, mattresses and duvets feel freight costs most.",
      open: "Spot prices. Contract rates can be quite different.",
      next: "Monitor", added: "2026-12-29",
      src: [["Drewry World Container Index", "https://www.drewry.co.uk/supply-chain-advisors/supply-chain-expertise/world-container-index-assessed-by-drewry"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-10-06", region: "Global", mats: "all", uses: ["home", "bedding"],
      title: "China gains share in home textiles for the EU and USA",
      what: "From January to July 2026 China supplied 42% of EU home textile imports, up from 38%, while Pakistan fell from 22% to 19%. In the USA China reached 37% and India fell to 25%. India's exports were down 7%.",
      why: "Dependence on China is growing in finished goods too, not only in fibres.",
      open: "Figures from one consultancy. The months after July are not included.",
      next: "Monitor", added: "2026-12-29",
      src: [["Wazir Advisors", "https://wazir.in/report/global-indian-home-textile-consumption-trade-update-october-2026/"]]
    },
    {
      stream: "innovation", kind: "University", date: "2026-12-02", mats: ["synth"], label: "Polyamide", uses: ["rug"], route: "chemical",
      title: "Cheap catalysts break down dyed nylon waste",
      what: "Northwestern University broke mixed polyamide 6 waste, including carpets, down into its building block within minutes, without solvents or careful sorting.",
      why: "Dyes and blends are what makes old carpets hard to recycle today.",
      open: "Laboratory results. A continuous plant still has to be shown.",
      next: "Monitor", added: "2026-12-29",
      src: [["Northwestern Engineering", "https://www.mccormick.northwestern.edu/news/articles/2026/12/a-cheaper-cleaner-path-to-recycling-stubborn-nylon/"], ["TexSPACE Today", "https://www.texspacetoday.com/can-cheap-catalysts-make-nylon-6-recycling-work-at-industrial-scale/"]]
    },
    {
      stream: "business", kind: "Investment", date: "2026-07-22", region: "Europe", company: "Syntetica", mats: ["synth"], label: "Polyamide", uses: ["home"], route: "chemical",
      title: "French start-up raises $30 million for nylon recycling", stage: "planned",
      what: "Syntetica raised $30 million (€26 million) for its first commercial recycling of both common types of polyamide from mixed textile waste. It says the types do not have to be separated first.",
      why: "Could bring recycled polyamide from textiles instead of fishing nets.",
      open: "Investors come mainly from clothing. No start date was found.",
      next: "Monitor", added: "2026-12-29",
      src: [["Kohan Textile Journal", "https://kohantextilejournal.com/syntetica-raises-30-million-nylon-textile-recycling/"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-04-22", region: "UK", company: "Epoch Biodesign", mats: ["synth"], label: "Polyamide", uses: ["rug"], route: "chemical",
      title: "London plant to recycle nylon with enzymes", stage: "planned",
      what: "Epoch Biodesign announced a plant for polyamide 6,6 that takes carpet fibre as well as clothing with elastane and airbag fabric. It should handle hundreds of tonnes a year.",
      why: "One of the few routes for polyamide 6,6 carpets.",
      open: "The opening was planned for the third quarter of 2026 and could not be confirmed.",
      next: "Monitor", added: "2026-12-29",
      src: [["Resource Media", "https://resourcemedia.eco/article/epoch-biodesign-to-open-worlds-largest-enzymatic-nylon-66-plant-in-london"]]
    },
    {
      stream: "business", kind: "Closure", date: "2026-05-27", region: "North America", company: "Aquafil", mats: ["synth"], label: "Polyamide", uses: ["rug"], route: "mechanical",
      title: "Aquafil closes its US carpet recycling site", stage: "stopped",
      what: "The plant in Phoenix took old carpets apart to recover polyamide. So many of them were polyester that it no longer paid off, the company says.",
      why: "Mixed carpet waste is a problem for every recycler. Rugs from one material are easier to recover.",
      open: "Recycled polyamide yarn continues to be made in Europe.",
      next: "Monitor", added: "2026-12-29",
      src: [["Floor Daily", "https://www.floordaily.net/floorfocus/sustainability-producer-update-highlight-of-new-programs-products-and-initiatives-from-flo/"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-10-10", region: "Asia", company: "Hyosung", mats: ["synth"], label: "Elastane", uses: ["home", "sofas"],
      title: "Elastane maker Hyosung raises its prices",
      what: "The South Korean company added 1,000 yuan per tonne (€0.13 per kg) in China from 8 October. Chinese producers followed only partly. China used 10% more elastane in the first eight months of 2026, and stocks fell.",
      why: "Stretch covers contain little elastane, so the effect on fabric prices is small.",
      open: "Demand comes mainly from sportswear.",
      next: "Monitor", added: "2026-12-29",
      src: [["BigGo Finance", "https://finance.biggo.com/news/e44423f7-a4e2-464a-bef5-3e18416e9879"]]
    },
    {
      stream: "business", kind: "Exports", date: "2026-11-02", region: "Asia", mats: ["bast"], label: "Coir", uses: ["rug"],
      title: "India dominates the world's coir supply",
      what: "India exported coir goods worth 66 billion rupees (€620 million) in the year to March 2026, led by coir pith for gardening and tufted mats. The country makes about two thirds of the world's coir.",
      why: "Door mats and natural rugs depend largely on one country.",
      open: "The figure includes garden products, and the source gives no comparison with the year before.",
      next: "Monitor", added: "2026-12-29",
      src: [["Whalesbook", "https://www.whalesbook.com/news/English/agriculture/Indias-Coir-Exports-Reach-indian-rupee6614-Crore-in-FY26/6ae850784fc30694db5766df"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-03-08", mats: ["leather"], label: "Leather alternatives", uses: ["sofas"],
      title: "Bio-based leather alternatives lack stretch for sofas",
      what: "Materials from fungi, plant fibres and coated textiles were stretched again and again. None recovered its shape as well as real leather in all tests, even with a high share of plastic.",
      why: "Upholstery has to spring back. Ask for elasticity and creep tests before a trial.",
      open: "Read from the summary. The materials tested are not named there.",
      next: "Request data", added: "2026-12-29",
      src: [["Cellulose (Springer)", "https://doi.org/10.1007/s10570-026-06994-5"]]
    },
    {
      stream: "innovation", kind: "Product launch", date: "2026-06-25", mats: ["leather"], label: "Leather alternatives", uses: ["sofas"],
      title: "Upholstery material made from used algae film", stage: "pilot",
      what: "The Australian studio Other Matter turns its own used algae-based sign film into a leather-like upholstery material. It was shown on seats in Copenhagen in June.",
      why: "An example of upholstery without PVC or polyurethane.",
      open: "Made in small batches. No wear data was found.",
      next: "Monitor", added: "2026-12-29",
      src: [["Viable Earth", "https://viable.earth/lifestyle/other-matter-introduces-algae-based-bio-leather-upholstery/"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-11-16", region: "Europe", company: "Circulose", mats: ["cotton", "mmcf"], uses: ["home"], route: "chemical",
      title: "Circulose restarts its cotton recycling plant", stage: "running",
      what: "The plant in Sundsvall, Sweden makes pulp again from discarded cotton textiles. Fibre makers turn it into viscose or lyocell. The company says 16 brands have committed to volumes and aims for 60,000 tonnes a year.",
      why: "One of the few large sources of recycled raw material for MMCF is back.",
      open: "The volume produced since the restart is not known. The chief executive left on 1 December.",
      next: "Request data", added: "2026-12-29",
      src: [["FashionUnited", "https://fashionunited.uk/news/business/circulose-restarts-commercial-scale-textile-recycling-production-names-interim-ceo/2026111691399"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-11-24", region: "Europe", company: "Spinnova", mats: ["mmcf"], label: "Wood-based fibre", uses: ["home"],
      title: "Spinnova produces fibre again at its demo factory", stage: "pilot",
      what: "The first batches from the factory in Jyväskylä, Finland are ready for customers. The fibre is made from wood pulp and side streams. A planned stock listing in the USA was postponed on 17 December.",
      why: "Samples in larger amounts may become available again in 2027.",
      open: "Use so far is mainly in clothing. Prices and volumes are not given.",
      next: "Monitor", added: "2026-12-29",
      src: [["Spinnova on production", "https://spinnovagroup.com/releases/spinnova-starts-production-runs-at-etelaportti-demo-factory/"], ["Spinnova on the listing", "https://spinnovagroup.com/releases/spinnova-postpones-its-planned-u-s-initial-public-offering-and-dual-listing-on-the-nasdaq-capital-market/"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-12-21", region: "Asia", company: "Loop and Ester Industries", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"], route: "chemical",
      title: "Loop plans polyester recycling plant in India", stage: "planned",
      what: "The Canadian company Loop and India's Ester Industries put the cost of their plant in Gujarat at $146 million (€136 million). It should recycle 45,000 tonnes of polyester textiles and PET plastic a year.",
      why: "Would add recycled polyester from textiles close to large textile mills.",
      open: "The start of building and the financing are not confirmed.",
      next: "Monitor", added: "2026-12-29",
      src: [["TexSPACE Today", "https://www.texspacetoday.com/loop-industries-and-ester-industries-plan-us146m-polyester-recycling-facility-in-india/"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-09-21", region: "Europe", company: "Igers", mats: ["cotton", "polyester"], uses: ["home"], route: "mechanical",
      title: "Italy's first complete textile recycling plant opens", stage: "running",
      what: "The site near Novara sorts used textiles with infrared light and tears them into fibre for spinning mills in one process. It may handle up to 19,200 tonnes of textile waste a year.",
      why: "A new European source of mechanically recycled fibre.",
      open: "Fibre quality and the buyers are not named.",
      next: "Request data", added: "2026-12-29",
      src: [["STADLER", "https://w-stadler.com/company/news/detail/from-textile-waste-to-spinning-grade-fiber-stadler-group-engineers-integrated-sorting-solution-for-igers-in-italy"]]
    },
    {
      stream: "business", kind: "Investment", date: "2026-09-17", region: "North America", company: "Ravel", mats: ["polyester", "cotton", "synth"], uses: ["home"], route: "chemical",
      title: "US start-up Ravel raises money to recycle blends", stage: "pilot",
      what: "The Seattle company raised $8.2 million (€7.1 million) to scale up from its pilot plant. It says its process purifies mixed textiles, such as polyester with elastane, into single fibres.",
      why: "Blends are the main obstacle in textile recycling.",
      open: "All claims come from the company, and it works with clothing first.",
      next: "Monitor", added: "2026-12-29",
      src: [["OSF", "https://ouispeakfashion.com/ravel-8-2-million-textile-recycling"]]
    },
    {
      stream: "business", kind: "Company", date: "2026-09-04", region: "Europe", company: "Purtiso", mats: ["foam"], uses: ["mattress", "sofas"], route: "chemical",
      title: "Belgian spin-off plans pilot for foam recycling", stage: "planned",
      what: "Purtiso, from the university KU Leuven, wants to start industrial trials in the Netherlands in 2027. It says its process recovers both polyol and isocyanate from flexible foam, good enough to replace new material.",
      why: "Most foam recycling today recovers only the polyol.",
      open: "The figures come from the company. A larger demonstration plant is only an intention.",
      next: "Monitor", added: "2026-12-29",
      src: [["PU Magazine", "https://www.pu-magazine.com/pu/news/meldungen/20260904-purtiso.php"]]
    },
    {
      stream: "business", kind: "Investment", date: "2026-12-17", region: "Europe", company: "Next-Gen Leather", mats: ["leather"], uses: ["sofas"],
      title: "Leather alternative from bacteria gets €2.6 million", stage: "pilot",
      what: "The Spanish start-up grows a cellulose material with bacteria at a pilot plant near Madrid. The money pays for tests, prototypes and the design of a factory. Furniture is one of its target markets.",
      why: "Another alternative to leather to watch for upholstery.",
      open: "Wear and light resistance for sofas are not reported.",
      next: "Monitor", added: "2026-12-29",
      src: [["Very Frontier", "https://www.veryfrontier.com/news/next-gen-leather-2-6m-biomaterials"]]
    },
    {
      stream: "innovation", kind: "Institute project", date: "2026-10-01", mats: ["foam"], uses: ["mattress", "sofas"],
      title: "Soft foam made more than 90% from renewable materials",
      what: "Fraunhofer LBF replaced both main chemicals of polyurethane foam, polyol and isocyanate, with bio-based versions. A partner cut the blocks into sofa cushions.",
      why: "Designed for existing machines, which would make a switch easier.",
      open: "Made in laboratory blocks so far. Cost and long-term wear are not given.",
      next: "Request data", added: "2026-12-29",
      src: [["Fraunhofer", "https://www.fraunhofer.de/en/press/research-news/2026/october-2026/sustainable-comfort.html"], ["Fraunhofer LBF release", "https://news.europawire.eu/fraunhofer-lbf-develops-over-90-bio-based-polyurethane-foam-for-upholstery-mattresses-and-vehicle-seating/eu-press-release/2026/10/01/19/55/03/181644/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-16", region: "Global", mats: ["cotton", "polyester", "bast", "wool", "mmcf", "leather"], uses: ["home", "sofas"],
      title: "EU and India sign free trade agreement",
      what: "The agreement was signed in Brussels on 16 December. EU import duties of up to 12% on Indian textiles, including home textiles, fall to zero when it takes effect. Duties on leather also go. The start is planned for summer 2027.",
      why: "Indian home textiles and leather could become cheaper for EU buyers from the second half of 2027.",
      open: "The European Parliament still has to agree. Rugs are not named in the texts read for this page.",
      next: "Monitor", added: "2026-12-29",
      src: [["European Commission", "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india/eu-india-agreements_en"], ["FashionUnited", "https://fashionunited.uk/news/business/india-and-eu-sign-landmark-free-trade-agreement-eliminating-duties-on-textiles-apparel-and-leather/2026121891908"]]
    },
    {
      stream: "business", kind: "Closure", date: "2026-12-14", region: "Asia", mats: ["leather"], uses: ["sofas"],
      title: "India's top court shuts 198 tanneries",
      what: "The Supreme Court ordered 198 tanneries in Tamil Nadu to close because they polluted the Palar river. Officials began cutting their power and sealing the sites the next day.",
      why: "Ask suppliers of Indian leather where their hides are tanned and whether deliveries are affected.",
      open: "Reports do not say how many of them make furniture leather. A trade magazine counts 190.",
      next: "Request data", added: "2026-12-29",
      src: [["DT Next", "https://www.dtnext.in/news/tamilnadu/sealing-of-198-tanneries-underway-in-vellore-ranipet-and-tirupattur-following-sc-order"], ["International Leather Maker", "https://internationalleathermaker.com/process-of-sealing-off-190-tanneries-in-tamil-nadu-underway/"]]
    },
    {
      stream: "business", farm: true, kind: "Supply", date: "2026-12-23", region: "North America", mats: ["bast"], label: "Hemp", uses: ["home", "rug", "sofas"],
      title: "New US farm law eases rules for fibre hemp",
      what: "The law signed on 23 December lets farmers register a crop as industrial hemp only. States may then use simpler checks for it instead of full THC sampling.",
      why: "Lower costs could bring more US fibre hemp to the market from the 2027 crop.",
      open: "States and the farm ministry must first change their own plans. One THC limit seems to contain a drafting error.",
      next: "Monitor", added: "2026-12-29",
      src: [["WeedPress on the signed law", "https://weedpress.org/2026/12/23/farm-bill-hr-11270-sec-10005-hemp-overhaul-reversed-thc-threshold/"], ["HFGA on the hemp section", "https://hfga.io/en/news/2026-farm-bill-deal-hemp-fiber-grain-growers/"]]
    },
    {
      stream: "business", kind: "Working conditions", date: "2026-12-24", region: "Global", mats: ["cotton"], uses: ["home", "bedding"],
      title: "US forced labour list adds home textiles",
      what: "The US Labor Department added 64 combinations of product and country to its list of goods linked to child or forced labour. Garments, home textiles and cottonseed products are among the new entries.",
      why: "The list is not an import ban, but it shows where supplier checks are most needed.",
      open: "Only a summary could be read, so the countries behind the home textile entries are not given here.",
      next: "Request data", added: "2026-12-29",
      src: [["Ecotextile News", "https://www.ecotextile.com/2026122468342/news/social-compliance-and-csr/textiles-added-to-us-forced-labour-list/"], ["US Labor Department, full list", "https://www.dol.gov/agencies/ilab/reports/child-labor/list-of-goods"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-29", fx: ["2026-10-29", "2026-12-29", "2026-12-29"], region: "Asia", mats: ["polyester", "cotton"], uses: ["home"],
      title: "Dearer coal raises costs for Gujarat's textile mills",
      what: "One common coal grade rose from about 7,000 rupees per tonne (€66 per tonne) to 9,000 rupees per tonne (€90 per tonne) in two months. Indonesia's benchmark price reached $136.48 per tonne (€128 per tonne) in late December, 35% more than a year earlier.",
      why: "Dyeing and printing need a lot of heat, so Indian mills may ask for higher fabric prices.",
      open: "No price increases by mills are reported yet.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles Resources", "https://www.textilesresources.com/news/surging-coal-prices-threaten-margins-at-gujarats-textile-mills/"]]
    },
    /* ---------- innovation */
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-28", mats: ["polyester"], uses: ["rug"],
      title: "Fully recycled polyester carpet passes automotive tests", route: "general",
      what: "Twelve needle-punched carpets with 0–100% recycled PET fibre were compared. One version with 100% recycled fibre met every requirement tested. Two others failed on abrasion.",
      why: "The construction matters as much as the recycled share, which is useful when specifying rugs.",
      open: "Fibre mix, weight and backing changed together, so the cause is not isolated.", next: "Request data",
      src: [["Journal of Composites Science", "https://doi.org/10.3390/jcs0004656746"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-26", mats: ["polyester"], uses: ["home", "rug"],
      title: "Zinc catalyst recycles unsorted polyester without solvent", route: "chemical",
      what: "Coloured bottles, blended textiles and carpet fibres were turned back into pure building blocks. The catalyst could be reused.",
      why: "Mixed and coloured waste is the main barrier to recycling home textiles and rugs.",
      open: "Shown at gram scale only.", next: "Monitor",
      src: [["Angewandte Chemie", "https://doi.org/10.1002/ange.2703683"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-23", mats: ["down", "polyester"], uses: ["bedding"],
      title: "Polyester aerogel insulates better than down",
      what: "A branched polyester fibre structure beat natural down at −5 °C and kept insulating at 80% humidity. It held about 85% of its resilience after 500 compressions.",
      why: "Moisture is the weak point of down, so this is a possible synthetic filling for duvets.",
      open: "Lab samples in a vest. The abstract does not mention washing or cost.", next: "Monitor",
      src: [["ACS Applied Polymer Materials", "https://doi.org/10.1021/acsapm.6c04644"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-18", mats: ["bast", "cotton"], label: "Jute, cotton", uses: ["home"],
      title: "More cotton and enzyme washing soften jute fabric",
      what: "A 70/30 cotton–jute fabric draped better and felt smoother than a 50/50 fabric. The 50/50 fabric was stronger and stiffer. Enzyme washing made both smoother.",
      why: "A practical recipe for using jute in curtains and cushion covers.",
      open: "Tested as shirt fabric, not as home textiles.", next: "Explore a trial",
      src: [["Research Journal of Textile and Apparel", "https://doi.org/10.1108/rjta-03-2026-0061"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-15", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Recycled polyol replaces 30% in new foam", route: "chemical",
      what: "Flexible foam was broken down with common organic acids and the recovered polyol was used in new foam. Up to 30% replacement barely changed strength or compression set.",
      why: "Gives a realistic ceiling to discuss with foam suppliers.",
      open: "At 50%, compression set rose from 2.5% to 11.6%. A model foam was used, not old mattresses.", next: "Request data",
      src: [["Polymers", "https://doi.org/10.3390/polym18243190"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-15", mats: ["down"], uses: ["bedding"],
      title: "Wide quilted strips keep down warmest",
      what: "Strip, square, diamond and hexagon quilting were compared with the same amount of down. Strips of about 12 cm gave the highest insulation among the quilted samples.",
      why: "Better insulation from the same down weight is a direct saving in duvets.",
      open: "Small samples with 10 g of down, not a full duvet.", next: "Explore a trial",
      src: [["Textiles", "https://doi.org/10.3390/textiles6040151"]]
    },
    {
      stream: "innovation", kind: "University", date: "2026-12-14", mats: ["wool"], uses: ["home", "bedding"],
      title: "Salt bath alters wool without a plastic coating",
      what: "Northwestern University found that a concentrated salt solution changes the surface and inner structure of wool.",
      why: "Washable wool normally needs chlorine and a thin plastic layer. This could become an alternative.",
      open: "Machine washability still has to be shown.", next: "Monitor",
      src: [["Northwestern Engineering", "https://www.mccormick.northwestern.edu/news/articles/2026/12/sweater-science-teaching-an-old-fiber-new-tricks/"]]
    },
    {
      stream: "innovation", kind: "University", date: "2026-12-12", mats: ["polyester", "cotton"], uses: ["home", "mattress", "sofas"],
      title: "Titanium catalyst recycles polyester mixed with cotton", route: "chemical",
      what: "Researchers in Tokyo and Osaka turned the polyester in textile waste, including mixes with cotton, into reusable chemicals and new polyesters.",
      why: "Polycotton is common in bed linen and covers, and is hard to recycle today.",
      open: "Laboratory scale. The paper's summary does not say what condition the cotton was in.", next: "Monitor",
      src: [["JACS Au paper", "https://doi.org/10.1021/jacsau.6c01540"]]
    },
    {
      stream: "innovation", kind: "University", date: "2026-12-11", mats: ["polyester", "cotton"], uses: ["home", "mattress", "sofas"],
      title: "Turin team separates polycotton with water", route: "mechanical",
      what: "The patented REC-FIBRE process breaks fabric into particles. In water, polyester tends to float and separates from the cotton.",
      why: "Could reduce the chemicals and time needed to separate blends.",
      open: "Only 50/50 blends were tested. The team expects six to twelve more months of work.", next: "Monitor",
      src: [["Politecnico di Torino", "https://www.polito.it/en/polito/communication-and-press-office/poliflash/towards-faster-more-sustainable-recycling-of-mixed-fibre"]]
    },
    {
      stream: "innovation", kind: "Industry review", date: "2026-12-10", mats: ["foam"], uses: ["mattress", "sofas"],
      title: "Five companies push mattress foam recycling forward", stage: "mixed", route: "chemical",
      what: "An industry review compares five routes. The largest plant, in Semoy, France, opened in 2021 and is designed for up to 200,000 mattresses a year. Covestro and Evonik aim to recover more of the original chemicals.",
      why: "Foam with polyol from old mattresses is already used in products, not only tested.",
      open: "Collection, transport and energy costs remain significant hurdles.", next: "Request data",
      src: [["BedTimes", "https://bedtimesmagazine.com/2026/12/can-old-mattress-foam-become-new-mattress-foam/"]]
    },
    {
      stream: "innovation", kind: "Conference", date: "2026-11-27", mats: ["polyester", "cotton", "pp", "bast", "mmcf", "wool"], label: "All textiles", uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "German textile institutes open one research hub",
      what: "The Tex Innovation Hub was launched at the Aachen-Dresden-Denkendorf textile conference. It gives companies one contact point for research expertise and start-up innovation.",
      why: "A quicker way to find a research partner for fibre and recycling questions.",
      next: "Monitor",
      src: [["TexData", "https://www.texdata.com/news/Research&Development/23094.html"]]
    },
    {
      stream: "innovation", kind: "Pilot project", date: "2026-12-07", mats: ["mmcf"], uses: ["home", "mattress", "bedding"],
      title: "Birla tests straw pulp for viscose and lyocell", stage: "pilot",
      what: "The two-year Sambandh project with Sweden's Lixea will spin pulp from wheat straw and sugar cane residue on Birla's pilot lines.",
      why: "Farm residue could reduce the dependence on wood and its deforestation risk.",
      open: "Both fibres have been spun in the lab. Pilot results are still to come.", next: "Monitor",
      src: [["Just Style", "https://www.just-style.com/news/birla-cellulose-lixea-crop-waste-pulp-textile-fibres/"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-02", mats: ["polyester"], uses: ["home", "bedding"],
      title: "Weaker recycled yarns shed more microfibres", route: "mechanical",
      what: "Virgin and three kinds of recycled polyester yarn were washed under a standard test. Lower yarn strength went together with more shedding.",
      why: "Strength data on recycled yarn may indicate shedding as well as durability.",
      open: "Yarns were tested, not finished products.", next: "Request data",
      src: [["Periodica Polytechnica", "https://doi.org/10.3311/ppch.44251"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-30", mats: ["foam"], uses: ["mattress", "sofas"],
      title: "Sugar-based coating halves foam's peak heat release",
      what: "Flexible foam was dipped in a water-based coating of glucose, phytic acid and metal ions. The zinc version cut peak heat release by 50%.",
      why: "Rules in California and the UK are moving away from traditional flame retardants.",
      open: "The full coating also contains polyethyleneimine, and comfort was not covered in the abstract.", next: "Request data",
      src: [["Safety Science and Technology", "https://doi.org/10.1002/sst3.70076"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-27", mats: ["leather"], uses: ["sofas"],
      title: "Tannery waste becomes a chrome-free tanning agent", route: "chemical",
      what: "Collagen from chrome leather shavings was combined with bio-based itaconic acid. The tanned leather withstood 88 °C before shrinking.",
      why: "Reuses a difficult waste stream and avoids new chrome.",
      open: "Lab trials. Ask about chrome residues, because the raw material is chrome-tanned waste.", next: "Monitor",
      src: [["Next Materials", "https://doi.org/10.1016/j.nxmate.2026.104139"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-11-19", mats: ["pp", "polyester", "wool"], uses: ["rug"],
      title: "Carpet recycling hinges on the backing", route: "general", access: "paid",
      what: "Covers carpet and textile waste as raw material for acoustic panels.",
      concl: "Pile yarn can be less than half the weight of a carpet. Latex, filler and backing decide which recycling routes work.",
      why: "Changing the backing may do more for recyclability than changing the pile fibre.",
      open: "The review looked at reuse in acoustic panels, not in new rugs.", next: "Explore a trial",
      src: [["Building Acoustics", "https://doi.org/10.1177/1351010x261507450"]]
    },
    {
      stream: "innovation", kind: "Award", date: "2026-11-05", mats: ["wool"], uses: ["home", "bedding"],
      title: "Coarse British wool becomes panels and pillows",
      what: "The Innovation in Wool Awards went to a rigid wool acoustic panel, a peat-free growing medium and a washable folding pillow filled with wool.",
      why: "The pillow is an example of a wool filling that can be washed.",
      next: "Request data",
      src: [["IWTO", "https://iwto.org/innovation-in-wool-awards-2026/"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-17", mats: ["bast"], label: "Hemp", uses: ["home", "rug"],
      title: "Lab route spins yarn from pure hemp",
      what: "Fibre from field-retted hemp was opened, cleaned, joined end to end and twisted into a two-ply yarn without any other fibre.",
      why: "Pure hemp yarn normally breaks during spinning because the fibres are coarse and uneven.",
      open: "Laboratory scale, and developed for composites rather than textiles.", next: "Monitor",
      src: [["Textile Research Journal", "https://doi.org/10.1177/00405175261511678"]]
    },
    {
      stream: "innovation", kind: "Institute project", date: "2026-11-30", dateText: "ended November 2026", mats: ["bast", "mmcf"], label: "Hemp, lyocell", uses: ["home"],
      title: "German project turns hemp waste into lyocell", route: "chemical",
      what: "ReHemp at Hochschule Niederrhein studied used and leftover hemp material as a raw material for lyocell fibre. The project ran for two years.",
      why: "Would give hemp products a recycling route and lyocell a source other than wood.",
      open: "No published results were found yet. Worth asking the institute.", next: "Request data",
      src: [["Hochschule Niederrhein", "https://www.hs-niederrhein.com/ftb/"]]
    },
    {
      stream: "innovation", kind: "Design school", date: "2026-10-25", dateText: "October 2026", mats: ["bast"], label: "Hemp", uses: ["rug", "sofas"],
      title: "Students test hemp for rugs and upholstery",
      what: "Students at UMPRUM in Prague made hemp carpets and upholstered furniture for Dutch Design Week. They found a hemp armchair cover firmer than a similar wool one.",
      why: "Points to upholstery and rugs as good uses for hemp, where softness matters less.",
      open: "A designer's observation, not a laboratory test.", next: "Explore a trial", background: true,
      src: [["Lampoon", "https://lampoonmagazine.com/umprum-sow-hemp-czech-hemp-textile-industry/"]]
    },
    {
      stream: "innovation", kind: "Institute project", date: "2026-10-01", dateText: "running until June 2027", mats: ["bast", "wool"], label: "Hemp, wool", uses: ["home", "rug", "sofas"],
      title: "Regional hemp and wool become carpet yarn", route: "mechanical",
      what: "The [Re]value project at Hochschule Niederrhein blends hemp, local sheep's wool and recycled wool into yarn for carpets, upholstery, curtains and acoustic panels.",
      why: "Aimed directly at home textiles, with pilot products planned.",
      open: "No test results published on the project page.", next: "Request data", background: true,
      src: [["Hochschule Niederrhein", "https://www.hs-niederrhein.com/ftb/"]]
    },
    {
      stream: "innovation", kind: "Production trial", date: "2026-06-25", mats: ["polyester"], uses: ["rug"],
      title: "Old polyester carpet spun into new carpet yarn", stage: "pilot", route: "mechanical",
      what: "Barmag, Object Carpet and the textile institute in Augsburg melted used single-material polyester carpet and spun it into carpet yarn, without adding virgin material.",
      why: "Shows that rugs made from one material can be recycled into rugs again.",
      open: "A production-scale trial, not yet a running recycling system.", next: "Explore a trial", background: true,
      src: [["Renewable Carbon News", "https://renewable-carbon.eu/news/?p=178780"]]
    },
    /* ---------- business */
    {
      stream: "business", company: "Filatex", kind: "Capacity", date: "2026-11-13", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Indian polyester textile recycling plant nears start", stage: "planned", route: "chemical",
      what: "Filatex plans to start its 27,000-tonne chemical recycling plant for polyester textiles from the end of December 2026.",
      why: "Would add an Asian source of textile-based recycled polyester besides China.",
      open: "A start date from the company. No start-up had been confirmed.", next: "Request data",
      src: [["Multibagg on Filatex", "https://www.multibagg.ai/market-pulse/articles/filatex-ecosis-recycling-plant-ppt-cmwey2d1e008q2cqxmpdtr4dk"]]
    },
    {
      stream: "business", kind: "Supply", date: "2026-12-07", region: "Asia", mats: ["polyester", "cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "China recovers about a quarter of discarded textiles", route: "general",
      what: "Industry figures put China's recovery rate at 22–28% of its 20–25 million tonnes of textile waste in 2025. In Europe, less than 1% becomes new textiles.",
      why: "China is likely to become the largest source of waste-based fibre as well.",
      open: "Recovery includes low-grade uses such as padding, so the two figures cannot be compared directly.", next: "Monitor",
      src: [["Polyestertime", "https://www.polyestertime.com/waste-textile-recycling-data-reality/"]]
    },
    {
      stream: "business", company: "Reju", kind: "Company", date: "2026-10-01", region: "Global", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Reju expects its first full-size plant around 2029", stage: "planned", route: "chemical",
      what: "The polyester recycler expects its first commercial plant, in the Netherlands, by the end of 2028 or in 2029. Plants in New York State and France come later.",
      why: "Large volumes of textile-based polyester from Europe are at least two years away.",
      next: "Monitor", background: true,
      src: [["Resource Recycling", "https://resource-recycling.com/recycling/2026/10/01/rejus-patrik-frisk-on-the-promise-of-textile-to-textile-recycling/"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-08-15", dateText: "2026", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Chinese recycler runs 50,000-tonne polyester line", stage: "running", route: "chemical",
      what: "Jiaren reports that the first line of a planned 150,000-tonne site runs at over 90% of capacity, turning polyester textiles into new raw material. It already ran a 30,000-tonne plant.",
      why: "The largest textile-to-textile polyester volume found for this page.",
      open: "Company figures from a conference abstract, not independently confirmed.", next: "Request data", background: true,
      src: [["Jiaren conference abstract", "https://advanced-recycling.eu/wp-content/uploads/2026/08/JiarenChemicalRecycling_Han_Abstract_ARC2026.pdf"]]
    },
    {
      stream: "business", kind: "Capacity", date: "2026-12-13", region: "North America", mats: ["bast"], label: "Hemp", uses: ["home", "rug", "sofas"],
      title: "US hemp processors move to ready-to-spin fibre", stage: "running",
      what: "IND HEMP added a line in Montana and now offers softened hemp fibre for spinners and nonwoven makers. Renaissance Fiber raised about $2.2 million (€2.0 million) for its first commercial plant in North Carolina.",
      why: "Processing is the bottleneck for textile hemp, so new lines matter more than new fields.",
      open: "The Renaissance plant was still being built. Volumes and prices are not given.", next: "Request data",
      src: [["Textile World", "https://www.textileworld.com/textile-world/fiber-world/2026/12/ind-hemp-adds-cottonizing-line/"], ["Cannabis Aficionado on Renaissance", "https://cannabisaficionado.com/renaissance-fiber-hemp-textile-financing-2026/"]]
    },
    {
      stream: "business", farm: true, kind: "Supply", date: "2026-07-15", dateText: "2026 harvest", region: "Europe", mats: ["bast"], label: "Linen", uses: ["home", "sofas"],
      title: "European flax area hits a third record",
      what: "At least 220,000 hectares were expected in France, Belgium and the Netherlands in 2026, up from about 200,000 in 2025.",
      why: "More fibre could ease linen prices, which rose again in early 2026.",
      open: "This is planted area. Yield and quality are not final.", next: "Monitor", background: true,
      src: [["Safilin", "https://www.safilin.fr/2026-flax-harvest/?lang=en"]]
    },
    {
      stream: "business", kind: "Supply chain", date: "2026-12-28", region: "Asia", mats: ["mmcf"], label: "Viscose", uses: ["home", "mattress", "bedding"],
      title: "Investigation traces viscose to Indonesian forest loss",
      what: "Mongabay used shipping records and supplier lists to follow viscose from subsidiaries of Royal Golden Eagle to several global fashion brands, through other manufacturers. One brand denied the link, and most did not comment.",
      why: "Viscose for home textiles comes from the same small group of producers. Ask suppliers where their pulp comes from.",
      open: "The links are indirect. They do not show that a specific product contains this viscose.", next: "Request data",
      src: [["Mongabay", "https://news.mongabay.com/2026/12/adidas-zara-and-other-major-fashion-brands-linked-to-indonesian-deforestation-through-popular-textile-fabric/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-26", region: "Asia", mats: ["bast"], label: "Jute", uses: ["home", "rug"],
      title: "India adds a second duty on jute from Bangladesh",
      what: "On 26 December India put a duty of about $102–140 per tonne (€95–131) on jute goods from Bangladesh for five years, to offset subsidies. It comes on top of the anti-dumping duties.",
      why: "Bangladeshi mills may look for other customers, which could help rug buyers outside India.",
      next: "Monitor",
      src: [["Prothom Alo", "https://en.prothomalo.com/business/local/xzk4d2ivos"]]
    },
    {
      stream: "business", company: "H&M", kind: "Company", date: "2026-12-22", region: "Global", mats: ["polyester"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "H&M ends $600 million Syre polyester deal", stage: "stopped", route: "chemical",
      what: "H&M is selling its stake in the textile-to-textile recycler and ending a seven-year purchase agreement worth $600 million (€561 million). Syre dropped a planned US plant and still pursues one in Vietnam.",
      why: "Announced purchase deals are not secured supply. Check plans that count on textile-based polyester before 2030.",
      open: "The reasons given are general: differing views on strategy.", next: "Monitor",
      src: [["FashionUnited", "https://fashionunited.com/news/business/h-m-group-exits-syre-and-scraps-600-million-dollar-recycled-polyester-deal/2026122276436"]]
    },
    {
      stream: "business", company: "On", kind: "Company", date: "2026-12-21", region: "Global", mats: ["polyester"], uses: ["home", "sofas"],
      title: "Swiss brand On launches 90% textile-to-textile shirt", stage: "running", route: "chemical",
      what: "On's first high-volume product arrives in January 2027 with fibre from Cyclone. It also signed a multi-year deal with Loop Industries.",
      why: "More than one supplier can deliver volume, even after the Syre setback.",
      open: "Clothing only so far. Price and tonnage are not disclosed.", next: "Request data",
      src: [["Just Style", "https://www.just-style.com/news/on-textile-to-textile-recycling-apparel/"]]
    },
    {
      stream: "business", farm: true, kind: "Supply risk", date: "2026-12-21", region: "Europe", mats: ["down"], uses: ["bedding", "sofas"],
      title: "Bird flu hits Hungarian breeding ducks",
      what: "H5N1 was confirmed in a flock of about 18,500 breeding ducks, which are being culled. Restriction zones are in place.",
      why: "Hungary is one of the certified down sources outside China.",
      open: "No effect on down supply or price has been reported.", next: "Monitor",
      src: [["Xinhua", "https://english.news.cn/20261222/ebb5483bbd1141fd9a4f09a09afbcb09/c.html"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-29", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Polyester fibre 15% below its October record", fx: ["2026-12-29", "2026-10-09"],
      what: "On the futures exchange in Zhengzhou, staple fibre closed at 7,734 yuan per tonne (€1.08 per kg) on 29 December. The record of 9,122 yuan (€1.22 per kg) was set on 9 October.",
      why: "Suppliers who raised prices in the autumn may have room to lower them again.",
      open: "These are futures prices for a standard spinning grade. Fibre for fillings is priced separately.", next: "Monitor",
      src: [["CEIC, Zhengzhou exchange", "https://www.ceicdata.com/en/china/zhengzhou-commodity-exchange-commodity-futures-settlement-price-daily/cn-settlement-price-zce-polyester-staple-fiber-1st-month"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-18", region: "Oceania", mats: ["wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Australian wool eases in the last sales of 2026", fx: ["2026-12-16"],
      what: "The main price indicator fell for a second week to 1,760 Australian cents per kg (€10.52 per kg). Good fine Merino held up better, while coarser crossbred types weakened.",
      why: "Fine wool for textiles costs more. Coarse wool for rugs follows its own market, led by New Zealand.",
      next: "Monitor",
      src: [["Global Cotton on the AWI report", "https://onglobalcotton.com/australian-wool-market-closes-2026-on-subdued-note-amid-weaker-prices/"], ["Elders", "https://elders.com.au/for-farmers/market-insights/latest-wool-market-update/"]]
    },
    {
      stream: "business", company: "Circulose", kind: "Company", date: "2026-12-14", region: "Europe", mats: ["cotton", "mmcf"], uses: ["home"],
      title: "Circulose turns cotton-rich waste into viscose pulp", stage: "running", route: "chemical",
      what: "The European Commission profiled the Swedish company, which removes dyes and polyester from cotton-rich textiles and sells the rest as pulp for new fibres.",
      why: "A route to recycled content in viscose bed linen and curtains.",
      open: "Recyclers still struggle to compete with cheap virgin cotton.", next: "Request data",
      src: [["European Commission", "https://environment.ec.europa.eu/news/cotton-wood-pulp-how-policy-and-market-logistics-are-unlocking-europes-circular-clothing-economy-2026-12-14_en"]]
    },
    {
      stream: "business", kind: "Supply", date: "2026-12-10", region: "Global", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "World cotton stocks head for a decade low",
      what: "The December forecast cuts world production to about 25.2 million tonnes and stocks to 14.7 million tonnes. India accounts for the largest cut.",
      why: "Less buffer means that weather in one country can move prices everywhere.",
      next: "Monitor",
      src: [["Report summary", "https://www.csfae.cn/en/a/5763/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-07", region: "Asia", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "India's duty-free cotton window closes 31 December",
      what: "A textiles ministry panel puts India's crop at its lowest since 2005–06 and imports at a record 9.5 million bales. An 11% import duty returns after 31 December unless the waiver is extended.",
      why: "Indian bed linen and towels could become more expensive in early 2027.",
      open: "Mills want an extension. No decision was found.", next: "Monitor",
      src: [["KNN India", "https://knnindia.co.in/news/newsdetails/sectors/textilegarmentshandicraft/indias-cotton-imports-may-hit-record-95-million-tonnes-as-domestic-output-falls"], ["CMB News", "https://commodity-board.com/india-s-cotton-crunch-record-shortfall-turns-importer-again"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-02", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Vietnam and Indonesia keep polyester duties in play",
      what: "Indonesia is reviewing duties on staple fibre from India, China and Taiwan. Vietnam renewed duties on filament yarn for five years: up to 17.45% for China and 54.90% for India.",
      why: "The cheapest fibre may not be the cheapest once it reaches the factory country.",
      next: "Monitor",
      src: [["Indonesia Tribune", "https://indonesiatribune.com/indonesian-anti-dumping-committee-launches-review-of-polyester-staple-fiber-imports/"], ["CCFGroup overview", "https://www.ccfgroup.com/newscenter/newsview.php?Class_ID=D00000&Info_ID=2026111830032"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-01", dateText: "December 2026", region: "Asia", mats: ["down"], uses: ["bedding", "sofas"],
      title: "Duck down price falls 19% in six months", fx: ["2026-06-03", "2026-12-21"],
      what: "White duck down dropped from about 492 yuan per kg (€63 per kg) in early June to around 400 yuan (€56 per kg) in December.",
      why: "A good moment to review duvet and pillow costs for 2027.",
      open: "One source. Bird flu in Europe could change the picture.", next: "Request data",
      src: [["Longbridge", "https://longbridge.com/en/topics/45920183"]]
    },
    {
      stream: "business", kind: "Supply", date: "2026-11-15", dateText: "November 2026", region: "Global", mats: ["pp"], uses: ["mattress", "rug", "sofas"],
      title: "China's polypropylene build-out squeezes other regions",
      what: "Chinese capacity reached 49.2 million tonnes in 2025, up 71% since 2020. Plants in Japan and Southeast Asia now run far below capacity.",
      why: "Regional suppliers may close even though prices rose in 2026. Check where your yarn supplier buys its raw material.",
      next: "Monitor",
      src: [["Rhodium Group", "https://rhg.com/wp-content/uploads/2026/11/Chinas-Chemicals-Capacity-Buildout.pdf"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-10-31", dateText: "January–October 2026", region: "Europe and Türkiye", mats: ["pp", "polyester"], uses: ["rug"],
      title: "Türkiye ships $1.8 billion of machine-made carpets",
      what: "Total Turkish carpet exports reached about $2.3 billion (€2.1 billion) in ten months. Machine-made carpets made up $1.8 billion (€1.6 billion) of that.",
      why: "Türkiye is the main alternative to China for machine-made rugs.",
      open: "The figures are not split by fibre.", next: "Monitor", background: true,
      src: [["Kohan Textile Journal", "https://kohantextilejournal.com/the-best-turkish-carpet-brands/"]]
    },
    {
      stream: "business", company: "Lenzing", kind: "Company", date: "2026-08-11", region: "Europe", mats: ["mmcf"], uses: ["home", "mattress", "bedding"],
      title: "Lenzing closes two pioneering lyocell plants",
      what: "Fibre production in Heiligenkreuz, Austria stops by the end of 2026, and in Grimsby, UK by the end of 2027. Volumes move to Lenzing's larger sites.",
      why: "Fewer European lyocell sources. Confirm which site supplies you.",
      next: "Request data", background: true,
      src: [["Textalks", "https://textalks.com/lenzing-to-close-historic-lyocell-plants-as-strategy-shifts-to-premium-fibres-and-nonwovens/"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-12-28", region: "North America", mats: ["leather"], uses: ["sofas"],
      title: "US cow hides sell for $2 to $8 each",
      what: "In the week before Christmas, branded cow hides brought about $2 each (€1.87 each) and dairy cow hides $7 to $7.50 (€6.56–7.02), according to the US farm ministry.",
      why: "Raw hides are cheap, so leather prices depend mostly on tanning and finishing.",
      open: "The report changes every week and showed no steer hides this time.",
      next: "Monitor", background: true,
      src: [["USDA hide report", "https://www.ams.usda.gov/mnreports/ams_3641.pdf"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-05-05", region: "Oceania", mats: ["wool"], uses: ["rug", "sofas"],
      title: "New Zealand coarse wool price more than doubles", fx: ["2026-03-16", "2022-06-30"],
      what: "The strong wool indicator reached NZ$5.34 per kg (€2.72 per kg) in March 2026, up from NZ$2.26 (€1.35 per kg) in mid-2022, because sheep numbers fell faster than demand grew.",
      why: "This is the wool used in rugs, so higher rug costs are likely to last.",
      open: "", next: "Monitor", background: true,
      src: [["B2B News", "https://b2bnews.co.nz/news/nz-wool-prices-up-130-percent-as-supply-shrinks-faster-than-demand-grows/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-04-30", region: "Global", mats: ["foam"], uses: ["mattress", "bedding", "sofas"],
      title: "Chinese foam chemicals flow to Türkiye and Asia",
      what: "In March 2026, China's TDI exports to Türkiye were 2.5 times those of a year earlier. Polyol exports to Southeast Asia nearly tripled.",
      why: "Foam makers outside China increasingly depend on Chinese chemicals, even when the foam is made locally.",
      open: "Monthly figures can swing a lot.", next: "Request data", background: true,
      src: [["PUdaily", "https://www.pudaily.com/news/64354/the-global-south-pivot-decoding-chinas-pu-export-surge"]]
    },
    /* ---------- companies: retailers, brands and product makers */
    {
      stream: "business", company: "JYSK", kind: "Results", date: "2026-11-26", region: "Global", mats: [], uses: ["home", "mattress", "bedding"],
      title: "JYSK reports record sales and 168 new stores",
      what: "Sales for 2025/26 rose 12.9% to DKK 52.3 billion (€7.0 billion) and operating profit rose 29.5%. JYSK says suppliers behind 47.6% of its supplier emissions now have approved climate targets.",
      why: "A fast-growing buyer of bedding and mattresses, and one that expects climate targets from suppliers.",
      next: "Monitor", added: "2026-12-29",
      src: [["JYSK", "https://www.mynewsdesk.com/jysk/pressreleases/jysk-delivers-record-results-and-invests-in-further-expansion-3483824"]]
    },
    {
      stream: "business", company: "Dunelm", kind: "Results", date: "2026-10-15", region: "UK", mats: [], uses: ["home", "bedding"],
      title: "Dunelm sales recover after a warm summer",
      what: "The UK home retailer reports sales of £433 million (€512 million) for the 13 weeks to 26 September, up 1.1%. Growth returned to about 4% in the last seven weeks.",
      why: "Shows how strongly warm weather can hold back sales of home goods.",
      next: "Monitor", added: "2026-12-29",
      src: [["Furniture News", "https://furniturenews.net/news/dunelm-makes-progress-following-warm-weather"]]
    },
    {
      stream: "business", company: "H&M HOME", kind: "Stores", date: "2026-10-16", region: "Global", mats: [], uses: ["home"],
      title: "H&M HOME opens first store in a new format",
      what: "The renovated flagship on Drottninggatan in Stockholm is the first with a new store concept and visual identity. The rooms are arranged by area of the home.",
      why: "Shows how a large fashion group wants to position its home range.",
      open: "The release does not say how many stores will follow.",
      next: "Monitor", added: "2026-12-29",
      src: [["H&M Group", "https://hmgroup.com/news/hm-home-reopens-flagship-store-stockholm/"]]
    },
    {
      stream: "business", company: "Victoria and Balta", kind: "Finance", date: "2026-12-21", region: "EU", mats: [], uses: ["rug"],
      title: "Balta owner Victoria borrows £50 million at 15%",
      what: "The flooring group reports first-half sales of £553.9 million (€661 million), up 4.8%, but lower underlying profit. It is moving Balta production from Belgium to Türkiye, where output is getting close to the planned volume. The new loan is £50 million (€60 million), and the group wants a full financing plan by 22 January 2027.",
      why: "A large European rug supplier is under financial pressure. Buyers may want a second source.",
      next: "Request data", added: "2026-12-29",
      src: [["Victoria half-year report", "https://www.investegate.co.uk/announcement/rns/victoria--vcp/half-year-report/9942329"], ["AskTraders on the loan", "https://www.asktraders.com/analysis/victoria-raises-50m-from-noteholders-at-15-interest/"]]
    },
    {
      stream: "business", company: "Oriental Weavers", kind: "Results", date: "2026-11-20", region: "Global", mats: [], uses: ["rug"],
      title: "Oriental Weavers raises its 2026 sales target",
      what: "The Egyptian carpet maker now expects revenue of EGP 29 billion ($524 million, €477 million), about 19% above 2025. Net profit for January to September rose 59%.",
      why: "A weaker Egyptian pound makes its rugs cheaper abroad, which strengthens Egypt as a source.",
      open: "Read in the press, not in the company report.",
      next: "Monitor", added: "2026-12-29",
      src: [["Billionaires.Africa", "https://www.billionaires.africa/2026/11/22/egyptian-tycoon-yasmine-khamiss-oriental-weavers-lifts-2026-sales-target-to-524-million/"]]
    },
    {
      stream: "business", company: "Romo and Jacaranda", kind: "Acquisition", date: "2026-12-09", region: "UK", mats: [], uses: ["rug"],
      title: "Fabric house Romo buys rug maker Jacaranda",
      what: "The British fabric and wallcovering group acquired Jacaranda, which sells handwoven rugs and carpets sourced from India.",
      why: "Fabric and rug ranges are moving under the same owners.",
      next: "Monitor", added: "2026-12-29",
      src: [["Interior Design", "https://interiordesign.net/designwire/on-the-move-december-2026-edition"]]
    },
    {
      stream: "business", company: "Hilding Anders", kind: "Closure", date: "2026-12-09", region: "EU", mats: [], uses: ["mattress"],
      title: "Hilding Anders closes its Belgian mattress factory",
      what: "The Swedish group stopped production in Zingem and filed for bankruptcy there. More than 100 people lose their jobs. The company names weak demand in France, Chinese competition and higher raw material and transport costs.",
      why: "Confirms how thin margins are in European mattress production.",
      next: "Monitor", added: "2026-12-29",
      src: [["VRT (Dutch)", "https://www.vrt.be/vrtnws/nl/2026/12/09/kruisem-matrassenfabrikant-hilding-anders-belgium-failliet/"], ["Vraag & Aanbod (Dutch)", "https://vraagenaanbod.be/2026/12/16/matrassenfabrikant-hilding-anders-uit-kruisem-vraagt-faillissement-aan/"]]
    },
    {
      stream: "business", company: "Somnigroup", kind: "Acquisition", date: "2026-11-09", region: "North America", mats: [], uses: ["mattress"],
      title: "Tempur owner Somnigroup completes Leggett & Platt purchase",
      what: "The deal with the bedding component maker closed on 26 August 2026. Third-quarter sales rose 10.8% to $2.35 billion (€2.1 billion), mainly because Leggett & Platt was included.",
      why: "A large mattress group now owns a component supplier that also serves its competitors.",
      next: "Monitor", added: "2026-12-29",
      src: [["Somnigroup, SEC filing", "https://www.sec.gov/Archives/edgar/data/0001206264/000120626426000129/sgireports3q2026results.htm"]]
    },
    {
      stream: "business", company: "Natuzzi", kind: "Results", date: "2026-12-15", region: "EU", mats: [], uses: ["sofas"],
      title: "Natuzzi loss widens, factories to be consolidated",
      what: "The Italian sofa maker reports third-quarter sales of €57.5 million, down from €74.4 million, and a loss of €14.4 million. Its 2027–2031 plan foresees fewer unprofitable own stores and a smaller factory network.",
      why: "A well-known sofa supplier is restructuring.",
      open: "The plan does not say which factories are affected.",
      next: "Monitor", added: "2026-12-29",
      src: [["Natuzzi press release", "https://www.financialcontent.com/article/bizwire-2026-12-15-natuzzi-announces-third-quarter-2026-financial-results-and-outlines-the-strategic-priorities-of-its-20272031-business-plan"]]
    },
    {
      stream: "business", company: "DFS", kind: "Results", date: "2026-11-13", region: "UK", mats: [], uses: ["sofas"],
      title: "DFS warns of softer demand for sofas",
      what: "The UK sofa retailer says orders fell 2.5% in the first 12 weeks of its financial year, and that market demand weakened further in the seven weeks after that.",
      why: "Weak sofa demand in the UK also lowers demand for foam, covers and filling.",
      next: "Monitor", added: "2026-12-29",
      src: [["Furniture News", "https://furniturenews.net/news/dfs-warns-of-softening-demand"]]
    },
    {
      stream: "business", company: "La-Z-Boy", kind: "Results", date: "2026-11-17", region: "North America", mats: [], uses: ["sofas"],
      title: "La-Z-Boy grows through its own stores",
      what: "Sales for the quarter to 24 October rose 1% to $526 million (€479 million). Written sales in its own stores rose 11%.",
      why: "A large US sofa maker is still growing, just before import duties on sofas are due to rise.",
      next: "Monitor", added: "2026-12-29",
      src: [["La-Z-Boy, SEC filing", "https://www.sec.gov/Archives/edgar/data/0000057131/000005713126000042/fy27q2pressrelease.htm"]]
    },
    {
      stream: "business", company: "Man Wah", kind: "Results", date: "2026-11-16", region: "Asia", mats: [], uses: ["sofas"],
      title: "Man Wah sells 18% fewer sofas in China",
      what: "Revenue in China fell 11.6% in the six months to September 2026, while the number of sofas it exported rose about 12%. Profit fell 84% to HK$185 million (€21 million). The company names higher production costs and write-downs on a US company it bought.",
      why: "One of China's largest sofa makers is shifting towards export as demand at home weakens.",
      next: "Monitor", added: "2026-12-29",
      src: [["Man Wah interim report", "https://www.manwahholdings.com/en/upload/file/20261116/20261116150217.pdf"]]
    },
    {
      stream: "business", company: "Kuka Home", kind: "Results", date: "2026-10-27", region: "Asia", mats: [], uses: ["sofas"],
      title: "Kuka Home reports lower sales and profit",
      what: "The Chinese sofa maker reports sales of 14.7 billion yuan (€2.0 billion) for January to September, down 1.9%. Net profit fell 9.9%.",
      why: "Together with Man Wah, it points to weak demand for upholstered furniture in China.",
      open: "The figures are unaudited.",
      next: "Monitor", added: "2026-12-29",
      src: [["Tencent News (Chinese)", "https://news.qq.com/rain/a/20261027A0BTB800"]]
    },
    {
      stream: "business", company: "Sleemon (Xilinmen)", kind: "Ownership", date: "2026-12-08", region: "Asia", mats: [], uses: ["mattress"],
      title: "Main owner of mattress maker Sleemon enters court restructuring",
      what: "A court in Shaoxing accepted the restructuring of the main shareholder on 8 December. The company says production runs as normal, but that control of the company may change. Its nine-month sales were 5.8 billion yuan (€801 million), down 6.1%.",
      why: "Sleemon led online mattress sales in China in the second quarter. Buyers should follow who takes over.",
      open: "Whether the restructuring succeeds.",
      next: "Monitor", added: "2026-12-29",
      src: [["Huxiu (Chinese)", "https://m.huxiu.com/article/4916816.html"], ["Beijing News (Chinese)", "https://k.sina.cn/article_1644114654_61ff32de02002ctvk.html"], ["Beijing Business Today (Chinese)", "https://k.sina.cn/article_5952915705_162d248f906703s4ba.html"]]
    },
    {
      stream: "business", company: "Healthcare (MLILY)", kind: "Results", date: "2026-11-02", region: "Asia", mats: [], uses: ["mattress", "bedding"],
      title: "Factory fire pushes foam mattress maker MLILY into loss",
      what: "Sales for January to September rose 7.5% to 7.26 billion yuan (€974 million), but a fire at its factory in the eastern USA led to a net loss of 375 million yuan (€50 million). It is also closing its factory in Spain. Pillow sales grew 27.6% in the third quarter.",
      why: "Supply to Europe will come from China and Serbia instead of Spain.",
      next: "Request data", added: "2026-12-29",
      src: [["Leju Finance (Chinese)", "https://m.lejucaijing.com/news-7523312205203960868.html"]]
    },
    {
      stream: "business", company: "Luolai", kind: "Results", date: "2026-10-26", region: "Asia", mats: [], uses: ["home"],
      title: "Chinese bedding group Luolai grows profit by 28%",
      what: "Sales for January to September rose 5.4% to 3.57 billion yuan (€479 million) and net profit rose 27.9%.",
      why: "Results differ widely between Chinese bedding makers: Mercury Home Textile reported a 22% lower profit for the third quarter.",
      next: "Monitor", added: "2026-12-29",
      src: [["Sina Finance (Chinese)", "https://finance.sina.com.cn/stock/aiassist/yjbg/2026-10-26/doc-iniwqarn2474192.shtml"], ["Sina on Mercury (Chinese)", "https://finance.sina.com.cn/7x24/2026-10-28/doc-iniwukpw3391115.shtml"]]
    },
    {
      stream: "business", company: "XXXLutz and Porta", kind: "Acquisition", date: "2026-10-13", region: "EU", mats: [], uses: ["home", "mattress", "sofas"],
      title: "EU examines XXXLutz takeover of Porta",
      what: "The European Commission opened an in-depth review of the deal. It would join Porta's more than 140 stores with over 1,800 stores of the XXXLutz group, which buy together. The decision is due by 25 February 2027.",
      why: "Would create an even larger buyer of furniture in Germany, Czechia and Slovakia.",
      next: "Monitor", added: "2026-12-29",
      src: [["European Commission (German)", "https://germany.representation.ec.europa.eu/nachrichten-und-veranstaltungen/pressemitteilungen/europaische-kommission-leitet-eingehende-prufung-der-ubernahme-von-porta-durch-xxxlutz-ein-2026-10-13_de"]]
    },
    {
      stream: "business", company: "Maisons du Monde", kind: "Results", date: "2026-10-23", region: "EU", mats: [], uses: ["home", "sofas"],
      title: "Maisons du Monde sales fall 21% in a quarter",
      what: "The French home retailer blames late deliveries and fewer promotions. It also reports that furniture sales in France are down 5% this year.",
      why: "Shows a weak French market and how much late deliveries cost.",
      next: "Monitor", added: "2026-12-29",
      src: [["Maisons du Monde press release", "https://www.manilatimes.net/2026/10/23/tmt-newswire/globenewswire/maisons-du-monde-3rd-quarter-and-9-month-sales-2026-highlights/2452182"]]
    },
    {
      stream: "business", company: "Polipol", kind: "Closure", date: "2026-11-07", region: "EU", mats: [], uses: ["sofas"],
      title: "German Polipol group to close Polish sofa factory",
      what: "Polipol is closing the Maripol factory for upholstered furniture in Kobylnica in northern Poland. All 259 people there lose their jobs.",
      why: "Poland is a main source of sofas for Europe, and capacity there is shrinking.",
      open: "The report does not say where the production will go.",
      next: "Request data", added: "2026-12-29",
      src: [["Lębork24 (Polish)", "https://www.lebork24.info/2026/11/07/fabryka-mebli-pod-slupskiem-do-likwidacji-259-osob-straci-prace/"]]
    },
    {
      stream: "business", company: "Wayfair", kind: "Results", date: "2026-11-04", region: "North America", mats: [], uses: ["home", "mattress", "rug", "sofas"],
      title: "Wayfair grows 11% in a flat US market",
      what: "The online retailer reports third-quarter sales of $3.4 billion (€3.0 billion), up 9.7%. US sales rose 11.4%, while it describes the US market as roughly flat.",
      why: "Wayfair is taking market share from other US sellers of home goods.",
      next: "Monitor", added: "2026-12-29",
      src: [["Wayfair, SEC filing", "https://www.sec.gov/Archives/edgar/data/0001616707/000161670726000195/a2026-11x04ex991.htm"]]
    },
    /* ---------- older news, added so that new readers see what the page covers */
    {
      stream: "business", kind: "Trade", date: "2026-11-27", region: "EU", mats: ["foam"], uses: ["mattress"],
      title: "EU opens dumping case on mattresses",
      what: "The European Commission is investigating mattresses from China and Türkiye. European producers say the EU market share of Chinese mattresses rose from 5% to 17%, and that their own fell from 87% to 74%. Provisional duties are possible within eight months.",
      why: "Mattresses from China and Türkiye may get more expensive in the EU during 2027. Duties could also be charged on earlier imports.",
      open: "The figures come from the complaint and have not been confirmed.",
      next: "Request data", added: "2026-12-29",
      src: [["Official Journal", "https://eur-lex.europa.eu/eli/C/2026/6281/oj/eng"], ["PUdaily", "https://www.pudaily.com/news/68545/from-polyols-to-mattresses-europe-expands-its-anti-dumping-offensive"]]
    },
    {
      stream: "business", company: "Carbios and Wankai", kind: "Capacity", date: "2026-11-26", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Plan for Chinese enzyme recycling plant dropped", stage: "stopped", route: "chemical",
      what: "Carbios and the Chinese polyester producer Wankai ended their partnership. It was to build China's first industrial plant that recycles polyester with enzymes. Wankai wants to focus on new polyester.",
      why: "Another large recycling plan is gone. Enzyme recycling at scale moves further away.",
      open: "Read in the trade press, which cites a Carbios statement.",
      next: "Monitor", added: "2026-12-29",
      src: [["Polyestertime", "https://www.polyestertime.com/carbios-wankai-pet-biorecycling-collapse/"]]
    },
    {
      stream: "business", kind: "Prices", date: "2026-11-25", region: "Asia", mats: ["polyester"], uses: ["home", "mattress", "bedding", "sofas"],
      title: "Polyester prices fall across Asia in November",
      what: "In two weeks the raw material paraxylene fell about 11% and PTA up to 9.6%. Filament yarn fell by up to 7.4%. Lower oil prices and weak demand from weaving mills were the main reasons.",
      why: "Shows how quickly polyester follows the oil price.",
      open: "The report covers the first half of November.",
      next: "Monitor", added: "2026-12-29",
      src: [["Polyestertime", "https://www.polyestertime.com/polyester-chain-prices-fall-asia-markets/"]]
    },
    {
      stream: "business", company: "PureCycle", kind: "Supply deal", date: "2026-11-16", region: "North America", mats: ["pp"], uses: ["rug", "sofas"],
      title: "PureCycle secures old polypropylene for three years", stage: "running", route: "chemical",
      what: "The US recycler signed a three-year contract with waste company WM for about 2 million pounds of polypropylene bales a month, roughly 11,000 tonnes a year.",
      why: "Steady supply of waste is a condition for recycled polypropylene of high purity.",
      open: "The sources are mainly packaging. Use in carpet yarn was not mentioned.",
      next: "Monitor", added: "2026-12-29",
      src: [["Resource Recycling", "https://resource-recycling.com/plastics/2026/11/16/purecycle-wm-sign-rare-3-year-bales-contract/"]]
    },
    {
      stream: "business", company: "Nau Verde", kind: "Capacity", date: "2026-11-26", region: "EU", mats: ["bast"], label: "Linen and hemp", uses: ["home", "sofas"],
      title: "Large flax and hemp spinning mill opens in Portugal",
      what: "Nau Verde opened in Santo Tirso on 26 November with 140 employees. From January 2027 it plans to make nine tonnes of yarn a day, which the company puts at about 3% of the linen used in Europe.",
      why: "Brings a step back to Europe that now happens mostly in Asia: spinning flax and hemp into yarn.",
      open: "The volumes are a target from the company.",
      next: "Request data", added: "2026-12-29",
      src: [["Portuguese government (Portuguese)", "https://recuperarportugal.gov.pt/2026/11/26/prr-apoia-regresso-da-fiacao-de-linho-a-portugal-com-o-projeto-lusitano/"], ["ECO (Portuguese)", "https://eco.sapo.pt/2026/11/26/textil-unica-com-250-trabalhadores-vai-produzir-3-do-linho-europeu/"]]
    },
    {
      stream: "business", kind: "Trade", date: "2026-12-11", region: "Global", mats: ["leather"], uses: ["sofas"],
      title: "Brazil's leather exports fall 18% in November",
      what: "Exports were worth $79.4 million (€73 million). From January to November the total was $979.5 million (€905 million), 5.5% less than a year earlier.",
      why: "Another sign that demand for leather stays weak worldwide.",
      next: "Monitor", added: "2026-12-29",
      src: [["Abrameq (Portuguese)", "https://www.abrameq.com.br/post/exporta%C3%A7%C3%B5es-de-couro-do-brasil-seguem-em-queda"]]
    },
    {
      stream: "business", kind: "Market", date: "2026-10-06", region: "EU", mats: ["polyester", "foam", "leather"], uses: ["sofas"],
      title: "European sofa market grows in price, not volume",
      what: "Research institute CSIL puts retail sales of upholstered furniture at about €40 billion in 2025. Value is up more than 20% since 2019, but the number of pieces is only back at the level before the pandemic.",
      why: "Growth comes from higher prices. Demand for foam, covers and leather has not grown with it.",
      next: "Monitor", added: "2026-12-29",
      src: [["CSIL", "https://www.worldfurnitureonline.com/news/europe-upholstered-furniture-market-consolidation-imports-2026/"]]
    },
    {
      stream: "business", company: "KPX Chemical", kind: "Capacity", date: "2026-07-06", region: "Asia", mats: ["foam"], uses: ["mattress", "sofas"],
      title: "South Korean firm plans foam recycling plant", stage: "planned", route: "chemical",
      what: "KPX Chemical will turn soft foam scrap into recycled polyol with technology from the German company H&S. Operations are planned from June 2027. The company says it can replace up to 30% of new polyol.",
      why: "Would be the first use of this German technology in Asia.",
      open: "All figures come from the company.",
      next: "Monitor", added: "2026-12-29",
      src: [["BedTimes", "https://bedtimesmagazine.com/2026/07/kpx-chemical-chinyang-polyurethane-co-ltd-enter-flexible-polyurethane-recycling-business/"]]
    },
    {
      stream: "business", company: "Lenzing", kind: "Results", date: "2026-11-05", region: "EU", mats: ["mmcf"], uses: ["home", "bedding"],
      title: "Lenzing earns more on fewer standard fibres",
      what: "Sales for January to September fell 2.3% to €1.93 billion, while adjusted profit (EBITDA) stayed at €353 million. The company is cutting capacity for standard fibres on purpose.",
      why: "Standard viscose from Europe is becoming scarcer, and Lenzing concentrates on branded fibres.",
      next: "Monitor", added: "2026-12-29",
      src: [["Lenzing press release", "https://www.finanzwire.com/press-release/lenzing-ag-etr-lenzing-improves-profitability-in-the-first-nine-months-of-2026-KnmmpsstYhT"]]
    },
    {
      stream: "business", company: "Hilding Anders", kind: "Closure", date: "2026-11-12", region: "EU", mats: [], uses: ["mattress"],
      title: "Hilding Anders also stops in Italy",
      what: "The mattress factory in Pove del Grappa with 48 employees applied for liquidation on 4 November. Production costs were high, orders had fallen, and much of the work had already moved to Croatia.",
      why: "Part of a wider retreat: the Belgian factory followed in December.",
      open: "The decision of the court was not reported.",
      next: "Monitor", added: "2026-12-29",
      src: [["L'Eco Vicentino (Italian)", "https://www.ecovicentino.it/bassano-del-grappa/pove-del-grappa/hilding-anders-nulla-di-fatto-in-regione-chiusura-e-licenziamenti-confermati/"]]
    },
    {
      stream: "business", company: "A.H. Beard", kind: "Investment", date: "2026-11-09", region: "Australia", mats: [], uses: ["mattress"],
      title: "Investor rescues Australian mattress maker A.H. Beard",
      what: "Softide Investment is recapitalising the 127-year-old company after a period in administration. Production in Australia and more than 200 jobs continue.",
      why: "Mattress makers are under pressure outside Europe too.",
      next: "Monitor", added: "2026-12-29",
      src: [["BedTimes", "https://bedtimesmagazine.com/2026/11/a-h-beard-secures-investment-to-continue-127-years-of-australian-manufacturing/"]]
    },
    {
      stream: "business", company: "Belysse", kind: "Results", date: "2026-10-23", region: "EU", mats: [], uses: ["rug"],
      title: "Belysse grows in the USA and shrinks in Europe",
      what: "The Belgian carpet maker reports third-quarter sales of €64.4 million, up 6.3%. Sales rose 19.6% in the USA and fell 13.9% in Europe.",
      why: "Carpet demand in Europe stays weak, and producers move their focus to the USA.",
      next: "Monitor", added: "2026-12-29",
      src: [["Belysse press release", "https://www.belysse.com/public/20261023_Belysse_3Q26_PR_EN.pdf"]]
    },
    {
      stream: "business", company: "Tarkett", kind: "Product range", date: "2026-11-16", region: "North America", mats: [], uses: ["rug"],
      title: "Tarkett cuts its range for homes in the USA",
      what: "The flooring group will keep mainly carpet and hard flooring for its core distributors. It names higher material costs, energy prices and low home sales.",
      why: "Fewer suppliers for carpets in private homes in the USA.",
      next: "Monitor", added: "2026-12-29",
      src: [["Floor Covering News", "https://www.fcnews.net/2026/11/tarkett-scales-back-residential-flooring-offerings/"]]
    },
    {
      stream: "business", company: "Pacific Lifestyle", kind: "Acquisition", date: "2026-10-30", region: "UK", mats: [], uses: ["home"],
      title: "Pacific Lifestyle buys home textiles brand Walton & Co",
      what: "The British family business takes over the brand and its product ranges. Walton & Co goes back to 1785 and supplies shops across the UK.",
      why: "Small home textiles brands in the UK are being bought up.",
      next: "Monitor", added: "2026-12-29",
      src: [["Furniture News", "https://furniturenews.net/news/pacific-lifestyle-acquires-yorkshire-home-textiles-brand"]]
    },
    {
      stream: "business", company: "Westbridge", kind: "Insolvency", date: "2026-03-23", region: "UK", mats: [], uses: ["sofas"],
      title: "British sofa maker Westbridge goes into administration",
      what: "Westbridge makes sofas for Marks & Spencer, John Lewis and Next and employs about 300 people. Its sister company Belfield Leisure, with about 200, is in administration as well.",
      why: "UK shops may lose a local sofa supplier.",
      open: "What happened to the factory since then could not be confirmed.",
      next: "Monitor", added: "2026-12-29",
      src: [["GB News", "https://www.gbnews.com/money/westbridge-furniture-limited-belfield-leisure-administration-jobs-at-risk"]]
    },
    {
      stream: "business", company: "Gruber Polstermöbel", kind: "Closure", date: "2026-10-02", region: "EU", mats: [], uses: ["sofas"],
      title: "German sofa maker Gruber stops after almost 100 years",
      what: "The family business in Sonnefeld ends production because no investor was found. It had 85 jobs when it filed for insolvency in August.",
      why: "Shows how hard the market is for small European sofa makers.",
      next: "Monitor", added: "2026-12-29",
      src: [["Fränkischer Tag on the closure (German)", "https://www.fraenkischertag.de/lokales/landkreis-coburg/wirtschaft/gruber-polstermoebel-insolvenzverfahren-wird-eroeffnet-art-590356"], ["Fränkischer Tag on the insolvency (German)", "https://www.fraenkischertag.de/lokales/landkreis-coburg/wirtschaft/gruber-polstermoebel-insolvent-80-arbeitsplaetze-in-gefahr-trump-iran-konsum-flaute-corona-inflation-art-578871"]]
    },
    {
      stream: "innovation", kind: "Pilot project", date: "2026-11-23", region: "North America", mats: ["polyester", "cotton"], uses: ["home"],
      title: "Automatic sorting for old textiles in North Carolina", stage: "planned", route: "general",
      what: "New machines will identify the fibre mix and colour of used textiles with infrared light. They should start in early 2027 and could sort up to 16 million kg a year.",
      why: "Sorting by fibre is the step that textile recycling still lacks.",
      open: "The volume is the maximum capacity, not a plan.",
      next: "Monitor", added: "2026-12-29",
      src: [["Just Style", "https://www.just-style.com/news/north-carolina-textile-sorting/"]]
    },
    {
      stream: "innovation", kind: "Product launch", date: "2026-11-19", region: "North America", mats: ["cotton"], uses: ["home"],
      title: "Recycled long-staple cotton with proof of origin", stage: "planned", route: "mechanical",
      what: "Recycler Recover and the US cotton organisation Supima will turn Pima cotton waste into fibre that can be traced with digital and laboratory methods.",
      why: "Longer fibres could allow finer yarns with recycled cotton.",
      open: "It is made for clothing first. Yarn data were not published.",
      next: "Request data", added: "2026-12-29",
      src: [["Polyestertime", "https://www.polyestertime.com/recycled-supima-cotton-circularity/"]]
    },
    {
      stream: "innovation", kind: "Pilot project", date: "2026-11-18", region: "Asia", mats: ["polyester"], uses: ["home"],
      title: "Korean city turns old banners into textiles", stage: "pilot", route: "chemical",
      what: "SK Chemicals and the city of Seogwipo will break used polyester banners down chemically and make new banners, clothing and uniforms from them. Trials started in November.",
      why: "A clean, known source of polyester textile waste makes chemical recycling easier.",
      open: "No volumes were given.",
      next: "Monitor", added: "2026-12-29",
      src: [["Renewable Carbon News", "https://renewable-carbon.eu/news/sk-chemicals-signs-waste-banner-recycling-agreement-with-seogwipo-city-to-supply-banners-and-textile-products/"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-24", mats: ["foam"], uses: ["mattress", "sofas"],
      title: "Catalyst breaks down soft foam without leaving residue", route: "chemical",
      what: "Researchers split flexible foam with hot water at 150 °C. Ammonium bicarbonate worked well as a catalyst and leaves no traces behind.",
      why: "Residues of catalysts often make recycled foam material hard to use.",
      open: "A first proof of concept in the laboratory.",
      next: "Monitor", added: "2026-12-29",
      src: [["Sustainability & Circularity NOW", "https://doi.org/10.1055/a-3010-5870"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-10-22", mats: ["mmcf"], uses: ["home"],
      title: "New solvents could replace the viscose process", access: "free",
      what: "Compares today's ways of spinning cellulose fibres with newer solvents.",
      concl: "Ionic liquids dissolve cellulose and can be recovered. Old textiles and paper can also serve as raw material.",
      why: "Most MMCF is still made with the viscose process, which needs many chemicals and much water and energy.",
      open: "Costs at industrial scale are not settled.",
      next: "Monitor", added: "2026-12-29",
      src: [["Materials", "https://doi.org/10.3390/ma19204425"]]
    },
    /* ---------- farming: crops, herds and flocks */
    {
      stream: "business", farm: true, kind: "Harvest", date: "2026-11-26", region: "Asia", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "India expects its smallest cotton crop since 2009",
      what: "The farm ministry puts the 2026/27 crop at 4.2 million tonnes, 11% less than last year and its lowest figure since 2009–10. The Cotton Association of India expects 4.8 million tonnes. June rain came late, and farmers are planting less cotton because of pests and better-paid crops.",
      why: "India is the second largest grower. Its mills need more imported cotton, which supports world prices.",
      open: "First estimates, which will be revised. The textiles ministry uses its own statistics and calls it the lowest since 2005–06.",
      next: "Monitor", added: "2026-12-29",
      src: [["Indian government", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2342093&lang=1&reg=3"], ["Cotton Association estimate", "https://www.textilesresources.com/news/india-cotton-crop-estimate-2026-27/"], ["StartupOriginals on the causes", "https://startuporiginals.substack.com/p/indias-cotton-crop-is-set-to-fall"]]
    },
    {
      stream: "business", farm: true, kind: "Exports", date: "2026-12-11", region: "South America", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Brazil heads for record cotton exports",
      what: "Brazil shipped 2.99 million tonnes from January to November, 16% more than a year earlier. Growers plan to plant 4.1% more for 2026/27.",
      why: "Brazil is now the largest cotton exporter and fills gaps left by India and China.",
      next: "Monitor", added: "2026-12-29",
      src: [["UkrAgroConsult", "https://ukragroconsult.com/en/news/brazil-set-for-record-cotton-exports-despite-reduced-purchases/"]]
    },
    {
      stream: "business", farm: true, kind: "Harvest", date: "2026-10-31", region: "Asia", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Xinjiang grows 96% of China's cotton",
      what: "The China Cotton Association expects a slightly higher yield despite the hottest summer since 1961, on 3.9% less land. Xinjiang's share of the national crop is estimated at 95.9%.",
      why: "Cotton grown in China comes almost entirely from the region that the US import ban targets.",
      open: "Xinhua is the Chinese state news agency. The figures are estimates from the industry association.",
      next: "Request data", added: "2026-12-29",
      src: [["Xinhua", "https://english.news.cn/20261031/71c68a48f8f94ada821e1c23fe068b19/c.html"]]
    },
    {
      stream: "business", farm: true, kind: "Harvest", date: "2026-11-17", region: "Asia", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Pakistan's cotton harvest runs 7% ahead",
      what: "Ginning factories had received 4.74 million bales by the end of October, against 4.44 million a year earlier.",
      why: "More local cotton helps the mills that make much of the bed linen and towels for Europe and the USA.",
      next: "Monitor", added: "2026-12-29",
      src: [["24News", "https://www.24newshd.tv/17-Nov-2026/pakistan-cotton-arrivals-rise-7pc-nearly-5-million-bales"]]
    },
    {
      stream: "business", farm: true, kind: "Standard", date: "2026-10-13", region: "Global", mats: ["cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"],
      title: "Better Cotton becomes a regenerative farming standard",
      what: "Farmers in the programme now have to use regenerative methods that suit their region, for example for soil health. Brands can use the standard for sourcing targets and product claims.",
      why: "Changes what a \"Better Cotton\" claim stands for.",
      open: "Regenerative does not mean organic: the two standards have different rules.",
      next: "Request data", added: "2026-12-29",
      src: [["FashionUnited", "https://fashionunited.uk/news/business/better-cotton-initiative-is-now-regenerative-standard-system/2026101390825"]]
    },
    {
      stream: "business", farm: true, kind: "Wool clip", date: "2026-12-03", region: "Australia", mats: ["wool"], uses: ["home", "rug", "sofas"],
      title: "Less Australian wool reaches the market",
      what: "In early December, 13.4% less Australian wool had been offered at auction than a year earlier. The number of sheep shorn this season is forecast at 56.3 million, 4.7% fewer.",
      why: "Australia is the main source of fine wool. Fewer sheep means less wool for years, not months.",
      open: "The sheep forecast is from August.",
      next: "Monitor", added: "2026-12-29",
      src: [["Australian Wool Innovation, week 23", "https://www.wool.com/market-intelligence/weekly-price-reports/20262027/week-23-december-2026/"], ["AWTA forecast", "https://awtawooltesting.com.au/news/historically-low-sheep-numbers-drive-modest-decline-in-2026-27-wool-production/"]]
    },
    {
      stream: "business", farm: true, kind: "Harvest", date: "2026-12-14", region: "EU", mats: ["bast"], label: "Linen", uses: ["home", "sofas"],
      title: "European flax harvest beats last year",
      what: "France, Belgium and the Netherlands harvested 222,578 hectares. The yield of long fibre is expected to be 1.1 tonnes per hectare, up from 1.0. The industry body expects a record supply until mid-2027.",
      why: "Good news for linen buyers after a dry summer.",
      open: "The yields are estimates from fibre producers.",
      next: "Monitor", added: "2026-12-29",
      src: [["Alliance for European Flax-Linen and Hemp", "https://allianceflaxlinenhemp.eu/en/flax-linen-hemp-economic-observatory"]]
    },
    {
      stream: "business", farm: true, kind: "Prices", date: "2026-10-01", region: "Asia", mats: ["bast"], label: "Jute", uses: ["home", "rug"],
      title: "Indian jute prices halve, then climb again", fx: ["2026-07-09", "2026-08-01", "2026-09-30"],
      what: "Raw jute fell from 18,300 rupees per 100 kg (€1.68 per kg) on 9 July to 9,100 rupees (€0.83 per kg) on 1 August, before the new crop. By the end of September it was back at 13,200 rupees (€1.21 per kg).",
      why: "Such swings make fixed prices for jute rugs risky for both sides.",
      open: "Prices are quotes from the traders' association for one grade (TD-5).",
      next: "Monitor", added: "2026-12-29",
      src: [["The Hans India", "https://www.thehansindia.com/business/raw-jute-prices-drop-by-50-in-west-bengal-1104299"], ["W. G. Clasen market report", "https://www.wgc.de/media/pages/produkte/jute/3d817bbcdf-1791452919/en_jute-marketreport_09.2026.pdf"]]
    },
    {
      stream: "business", farm: true, kind: "Animal health", date: "2026-12-25", region: "North America", mats: ["leather"], uses: ["sofas"],
      title: "Cattle parasite spreads to three US states",
      what: "The New World screwworm, a fly whose larvae eat living flesh, reached Texas in June, then New Mexico and Arizona. More than 300 animals were infected by December.",
      why: "Leather depends on how many cattle are slaughtered, and the US herd was already at a record low in May.",
      open: "An effect on hide supply has not been reported.",
      next: "Monitor", added: "2026-12-29",
      src: [["DTN", "https://dtnpf.com/agriculture/web/ag/livestock/article/2026/12/25/new-world-screwworm-arrives-us-soil"], ["Dallas Fed on the herd", "https://www.dallasfed.org/research/swe/2026/swe2612"]]
    },
    {
      stream: "business", farm: true, kind: "Animal health", date: "2026-12-08", region: "EU", mats: ["down"], uses: ["bedding", "sofas"],
      title: "Bird flu picks up in Europe during autumn",
      what: "From 29 August to 20 November, 65 outbreaks in kept birds and 354 cases in wild birds were reported in 27 European countries. The numbers were still rising in November.",
      why: "Outbreaks at duck and goose farms can cut the supply of down.",
      open: "The figures cover all poultry, not only ducks and geese.",
      next: "Monitor", added: "2026-12-29",
      src: [["ECDC and EFSA overview", "https://www.ecdc.europa.eu/en/publications-data/avian-influenza-overview-september-november-2026"]]
    },
    /* ---------- cotton companies */
    {
      stream: "business", company: "Welspun", kind: "Results", date: "2026-11-02", region: "Asia", mats: ["cotton"], uses: ["home", "bedding", "rug"],
      title: "Welspun grows with towels, bed linen and US pillows",
      what: "The Indian home textiles maker reports quarterly sales of 28.7 billion rupees (€270 million), up 16.9%. Exports of home textiles rose 18.3%, and its pillow business in the USA grew 2.4 times.",
      why: "One of the largest makers of towels and bed linen is moving into filled bedding made in the USA.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textile Insights", "https://textileinsights.in/welspun-living-achieves-net-cash-position-as-growth-and-margins-strengthen/"]]
    },
    {
      stream: "business", company: "Trident", kind: "Results", date: "2026-11-03", region: "Asia", mats: ["cotton"], uses: ["home"],
      title: "Trident sells less but earns almost twice as much",
      what: "The Indian maker of yarn, towels and bed linen reports quarterly income of 17.4 billion rupees (€164 million), down 3.7%. Net profit rose 93% to 1.8 billion rupees (€17 million).",
      why: "Better margins despite weaker sales, just before Indian cotton gets scarcer.",
      next: "Monitor", added: "2026-12-29",
      src: [["Trident investor presentation", "https://www.bseindia.com/xml-data/corpfiling/AttachHis/36307813-f06a-4b76-8522-fb0b33c8596b.pdf"]]
    },
    /* ---------- papers from the wider search (Europe PMC, OpenAlex) */
    {
      stream: "innovation", kind: "Journal paper", date: "2026-10-30", mats: ["polyester", "cotton"], uses: ["home"],
      title: "Fully recycled polyester-cotton yarn spun at industrial scale", route: "mechanical",
      what: "Yarn from recycled polyester with up to 50% recycled cotton was made on air-vortex machines and was strong enough for industrial knitting. Using only recycled fibre also lowered the cost.",
      why: "Shows that fully recycled blends can run on fast standard machines.",
      open: "Tested for knitting, not for woven bed linen.",
      next: "Explore a trial", added: "2026-12-29",
      src: [["Results in Materials (Elsevier)", "https://doi.org/10.1016/j.rinma.2026.101080"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-10-08", mats: ["polyester"], uses: ["home", "bedding", "sofas"],
      title: "Old polyester textiles melted into usable material again", route: "mechanical",
      what: "In a pilot, polyester from real textile waste lost quality when it was melted. Adding new polyester restored it more reliably than a chemical additive did.",
      why: "A simple route from textile to textile, if some new material is accepted in the mix.",
      open: "Pilot scale. The share of new polyester needed is not given in the summary.",
      next: "Request data", added: "2026-12-29",
      src: [["Recycling", "https://doi.org/10.3390/recycling11100180"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-16", mats: ["foam"], uses: ["sofas", "mattress"],
      title: "Soft foam with wood lignin springs back better",
      what: "Lignin, a by-product of paper making, replaced part of the oil-based polyol. With a crosslinker, resilience rose from 21% to 58%.",
      why: "Lignin is cheap and available. Poor resilience was its main weakness in foam.",
      open: "Laboratory result. Durability over years was not covered in the summary.",
      next: "Monitor", added: "2026-12-29",
      src: [["Industrial Crops and Products (Elsevier)", "https://doi.org/10.1016/j.indcrop.2026.124993"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-10-06", mats: ["foam"], uses: ["sofas", "mattress"],
      title: "Which flame retardant harms soft foam least",
      what: "Three additives were compared before and after ageing. Melamine at 4% gave the best balance of strength, sound absorption and heat resistance, especially after humid ageing.",
      why: "Helps when choosing a fire solution that keeps the comfort of the foam.",
      open: "The study aimed at sound-absorbing foam, not at furniture fire tests.",
      next: "Request data", added: "2026-12-29",
      src: [["Materials & Design (Elsevier)", "https://doi.org/10.1016/j.matdes.2026.117189"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-12", mats: ["foam"], uses: ["mattress"],
      title: "Old mattresses shredded whole for building materials", route: "mechanical",
      what: "A pilot project shredded complete mattresses and used them in light panels and gypsum. With 5–10% in gypsum, compressive strength stayed about the same.",
      why: "A possible outlet that does not need costly dismantling.",
      open: "Preliminary tests. Insulation got worse in one of the two routes.",
      next: "Monitor", added: "2026-12-29",
      src: [["Processes", "https://doi.org/10.3390/pr14223656"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-07", mats: ["cotton"], uses: ["home"],
      title: "Fabric design decides how well cotton recycles", route: "mechanical",
      what: "Thirteen cotton fabrics were torn back into fibre. Loosely woven fabrics kept up to 70% of the fibre long enough for spinning. Fine single-jersey knits did worst.",
      why: "Bed linen and curtains could be designed today so that they recycle better later.",
      open: "Laboratory process with new fabrics, not worn ones.",
      next: "Explore a trial", added: "2026-12-29",
      src: [["Waste Management (Elsevier)", "https://doi.org/10.1016/j.wasman.2026.115980"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-04", mats: ["cotton", "leather"], uses: ["sofas"],
      title: "Old cotton becomes a leather alternative", route: "mechanical",
      what: "Sheets made from cotton waste were coated with a biodegradable plastic. They became over 6.5 times stronger and passed 2,000 rubbing cycles.",
      why: "A use for cotton waste that is too short to spin.",
      open: "The sheets are still stiff, and upholstery usually needs far more rubbing cycles.",
      next: "Monitor", added: "2026-12-29",
      src: [["Textiles", "https://doi.org/10.3390/textiles6040138"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-10-08", mats: ["bast", "cotton"], label: "Hemp, cotton", uses: ["home"],
      title: "Hemp and recycled cotton share one yarn", route: "mechanical",
      what: "A yarn with about 42% hemp and recycled cotton kept good quality when mixed with new cotton. It cost about 7.7% less than hemp with new cotton only.",
      why: "A practical recipe for adding hemp and recycled cotton at the same time.",
      open: "Yarn tests only. Fabric wear was not covered in the summary.",
      next: "Explore a trial", added: "2026-12-29",
      src: [["Waste Management Bulletin (Elsevier)", "https://doi.org/10.1016/j.wmb.2026.100387"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-06", mats: ["mmcf"], label: "Lyocell", uses: ["home"],
      title: "Treatment stops lyocell from fraying when washed",
      what: "Three crosslinking agents kept lyocell fabric from splitting into fine hairs in the wet. Strength and dyeing stayed largely the same.",
      why: "Fraying is the main weakness of lyocell in bed linen that is washed often.",
      open: "The safety of the agents for skin contact was not covered.",
      next: "Request data", added: "2026-12-29",
      src: [["Langmuir (ACS)", "https://doi.org/10.1021/acs.langmuir.6c04743"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-14", mats: ["mmcf"], label: "Lyocell", uses: ["home"],
      title: "Pretreated pulp makes lyocell about 20% stronger",
      what: "Treating the pulp with alkali and grinding it very cold left far fewer undissolved particles. The threads became about 20% stronger.",
      why: "Cleaner dissolving could save energy and allow finer fibres.",
      open: "Single threads from the laboratory.",
      next: "Monitor", added: "2026-12-29",
      src: [["Carbohydrate Polymers (Elsevier)", "https://doi.org/10.1016/j.carbpol.2026.126037"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-30", mats: ["wool"], uses: ["home"],
      title: "Gentler tumble drying for wool",
      what: "A new heat pump programme dried wool fabric 22% faster with 28% less energy. Shrinkage stayed about the same.",
      why: "Easier care could make wool more attractive for blankets and covers.",
      open: "Tested on wool fabric, not on duvets.",
      next: "Monitor", added: "2026-12-29",
      src: [["Fashion and Textiles", "https://doi.org/10.1186/s40691-026-00490-x"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-12-10", mats: ["leather"], uses: ["sofas"],
      title: "Chrome-free leather suffers more in the wash",
      what: "After washing, chrome-free leather lost 14% of its area and 73% of its softness. Chrome-tanned leather lost 3% of its area and hardly any softness.",
      why: "Shows a real weakness to solve before washable chrome-free covers are promised.",
      open: "The leather was made for shoes, not for furniture.",
      next: "Request data", added: "2026-12-29",
      src: [["Materials Research Express", "https://doi.org/10.1088/2053-1591/aec916"]]
    },
    {
      stream: "innovation", review: true, kind: "Review article", date: "2026-12-01", mats: ["leather"], uses: ["sofas"],
      title: "Leather from mushrooms still needs strengthening", access: "free",
      what: "Covers how leather-like sheets are grown from fungi.",
      concl: "Most current work goes into making the sheets stronger, with softeners, crosslinking, pressing and coatings.",
      why: "Useful overview before talking to suppliers of mushroom leather.",
      open: "A review of research, not a test of products.",
      next: "Monitor", added: "2026-12-29",
      src: [["Leather Science and Engineering", "https://doi.org/10.12472/j.issn.1004-7964.202600066"]]
    },
    {
      stream: "innovation", kind: "Journal paper", date: "2026-11-30", mats: ["pp"], uses: ["sofas", "rug"],
      title: "How polypropylene upholstery resists pilling",
      what: "Woven fabrics from different bulky polypropylene yarns were brushed and rubbed. The study compares yarn type, weave and the amount of coating on the back.",
      why: "Pilling is a common complaint with soft polypropylene covers.",
      open: "The summary does not say which combination was best.",
      next: "Request data", added: "2026-12-29",
      src: [["Bilecik University journal", "https://doi.org/10.35193/bseufbd.1736487"]]
    },
    /* ---------- working conditions */
    {
      stream: "business", kind: "Working conditions", date: "2026-12-08", region: "Asia", mats: ["cotton", "polyester", "mmcf"], uses: ["home"],
      title: "Bangladesh raises its minimum wage for garment workers",
      what: "The lowest monthly wage rises from 12,500 taka (€93) to 17,000 taka (about $137, €126) from December. Unions had asked for 32,000 taka (€238) and call the new level too low.",
      why: "Sewing costs in Bangladesh will rise. Ask home textile suppliers which wage rules apply to them.",
      open: "The rule is for garment factories. Whether it covers home textiles was not confirmed.",
      next: "Request data", added: "2026-12-29",
      src: [["Views Bangladesh", "https://viewsbangladesh.com/gazette-published-fixing-minimum-wage-for-rmg-workers-at-tk-17000/"], ["Clean Clothes Campaign", "https://cleanclothes.org/news/2026/minimum-wage-for-garment-workers-in-bangladesh-set-at-exploitative-level-of-17-000-tk-per-month"]]
    },
    {
      stream: "business", kind: "Working conditions", date: "2026-10-21", region: "Asia", mats: ["cotton"], uses: ["home"],
      title: "Heat makes textile workers ill in Pakistan",
      what: "The Associated Press interviewed more than a dozen garment workers in Karachi. They reported fainting, little ventilation and lost wages when ill. All but one had lost pay because of heat.",
      why: "Pakistan is a main source of bed linen and towels. Heat protection is a fair question to suppliers there.",
      open: "The interviews were in garment factories, not in home textiles.",
      next: "Request data", added: "2026-12-29",
      src: [["Outlook India on the AP report", "https://www.outlookindia.com/international/pakistans-garment-workers-suffer-as-global-brands-safety-pledges-fall-short"]]
    },
    /* ---------- companies for wool, down and leather */
    {
      stream: "business", company: "Bremworth", kind: "Results", date: "2026-12-16", region: "Oceania", mats: ["wool"], uses: ["rug"],
      title: "Wool carpet maker Bremworth withdraws its forecasts",
      what: "The New Zealand company says sales volumes are not improving as expected. Investor David Ferrier took a majority stake this autumn.",
      why: "Wool carpet sells slowly even though the raw material is in demand.",
      next: "Monitor", added: "2026-12-29",
      src: [["NBR", "https://www.nbr.co.nz/investment/bremworth-pulls-forecasts-as-sales-lag/"]]
    },
    {
      stream: "business", company: "Huaying", kind: "Results", date: "2026-10-29", region: "Asia", mats: ["down"], uses: ["bedding"],
      title: "Chinese duck and down producer Huaying makes a loss",
      what: "Sales for January to September rose 7% to 4.06 billion yuan (€548 million), but the company lost about 36 million yuan (€4.9 million).",
      why: "Down is a by-product of duck meat. When the meat side loses money, the supply of down can shrink.",
      open: "The report does not split the result between meat and down.",
      next: "Monitor", added: "2026-12-29",
      src: [["Sing Tao (Chinese)", "https://m.stnn.cc/detail/6ae321908f9d2b19dd00a665.html"]]
    },
    {
      stream: "business", company: "Bonaudo and Siva", kind: "Acquisition", date: "2026-09-14", region: "EU", mats: ["leather"], uses: ["sofas"],
      title: "Italian tannery Bonaudo buys furniture leather maker Siva",
      what: "Bonaudo took control of Siva, which makes leather for luxury furniture, cars and yachts. The founding family stays involved.",
      why: "Italian tanneries keep merging, now also for upholstery leather.",
      next: "Monitor", added: "2026-12-29",
      src: [["La Conceria", "https://www.laconceria.it/en/tannery/bonaudo-announces-the-acquisition-of-siva/"]]
    }
  ],

  /* ------------------------------------------------ RECYCLING STATUS, one row per material group
     mech / chem: [level, text]. Level: 4 commercial, 3 early commercial, 2 pilot, 1 laboratory, 0 nothing found */
  recycling: [
    { mat: "polyester", next: "2027-10-15", share: "12% recycled", shareNote: "2025. 97% of it from bottles",
      mech: [4, "Bottles are melted into new fibre at large scale. Old textiles are still at pilot stage."],
      chem: [3, "Textiles are broken down to raw material and rebuilt. Running at scale in China, planned in India and Europe."],
      src: [["Pilot with old textiles", "https://doi.org/10.3390/recycling11100180"], ["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Review in Textiles, 2026", "https://doi.org/10.3390/textiles6010030"]] },
    { mat: "foam", next: "2027-07-05", share: "No figure", shareNote: "No global data found",
      mech: [4, "Shredded foam becomes carpet underlay and padding, not new mattress foam."],
      chem: [3, "Old mattress foam is turned into polyol for new foam. One industrial plant in France."],
      src: [["BedTimes", "https://bedtimesmagazine.com/2026/12/can-old-mattress-foam-become-new-mattress-foam/"]] },
    { mat: "cotton", next: "2027-10-15", share: "1% recycled", shareNote: "2025",
      mech: [4, "Textiles are torn back into fibre. The fibre gets shorter, so it is usually blended with virgin fibre."],
      chem: [3, "Cotton is dissolved and becomes MMCF, such as viscose, not cotton again."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Review in Textiles, 2026", "https://doi.org/10.3390/textiles6010030"]] },
    { mat: "pp", next: "2027-10-15", share: "0.4% recycled", shareNote: "2025",
      mech: [3, "Can be melted and respun, but very little recycled material goes into fibre."],
      chem: [2, "Dissolving polypropylene out of old carpets has been tested by Fraunhofer."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["New Atlas on Fraunhofer", "https://refractor.io/environment/recycling-polypropylene-discarded-carpets/"]] },
    { mat: "synth", next: "2027-10-15", share: "3% recycled", shareNote: "2025, polyamide. Elastane 3.4%, acrylic 1%",
      mech: [3, "Production waste and fishing nets are melted and spun again."],
      chem: [4, "Polyamide 6 from old carpets and nets is broken down to its building block and made new, for example into Econyl."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Menacovering on Aquafil", "https://menacovering.com/aquafil-carpet-yarns-econyl-growth"]] },
    { mat: "bast", next: "2027-07-05", share: "No figure", shareNote: "No global data found",
      mech: [2, "Hemp and wool blends with recycled wool are being tested for carpets and upholstery."],
      chem: [1, "Hemp waste has been studied as a raw material for lyocell."],
      src: [["Hochschule Niederrhein", "https://www.hs-niederrhein.com/ftb/"]] },
    { mat: "down", next: "2027-10-15", share: "1% recycled", shareNote: "2025",
      mech: [4, "Down from old duvets and jackets is cleaned, sorted and reused as filling."],
      chem: [0, "Not used."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Alpkit on Re:Down", "https://eu.alpkit.com/blogs/news/recycle-your-down-jacket-duvet-or-sleeping-bag-with-re-down"]] },
    { mat: "mmcf", next: "2027-10-15", share: "1.5% recycled", shareNote: "2025, made from recycled raw material",
      mech: [0, "No commercial figures found."],
      chem: [3, "Cotton-rich textile waste is dissolved and spun into new viscose or lyocell."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Review in Textiles, 2026", "https://doi.org/10.3390/textiles6010030"]] },
    { mat: "wool", next: "2027-10-15", share: "8% recycled", shareNote: "2025, highest of the natural fibres",
      mech: [4, "A long-established trade that tears wool back into fibre. Main centres are Prato in Italy, Panipat in India, and China."],
      chem: [1, "Breaks wool down to protein, not to fibre."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Review in Textiles, 2026", "https://doi.org/10.3390/textiles6010030"]] },
    { mat: "leather", next: "2027-07-05", share: "No figure", shareNote: "No global data found",
      mech: [4, "Offcuts are shredded and bonded into sheets with at least 50% leather fibre."],
      chem: [1, "Collagen from tannery waste is being tested as a tanning agent."],
      src: [["Textile Exchange 2026", "https://textileexchange.org/knowledge-center/reports/materials-market-report-2026/"], ["Next Materials", "https://doi.org/10.1016/j.nxmate.2026.104139"]] }
  ],

  /* ------------------------------------------------ EVENTS AHEAD: only the large international ones.
     until = last day of the last edition, so a card with two editions stays until both are over */
  events: [
    { date: "2027-01-12", until: "2027-01-15", dateText: "12–15 January 2027", place: "Frankfurt, Germany", title: "Heimtextil", what: "The largest home textiles fair worldwide. More room for bedding, mattresses and sleep in 2027.", mats: ["polyester", "synth", "cotton", "bast", "down", "mmcf", "wool"], uses: ["home", "bedding", "sofas"], src: [["Heimtextil", "https://heimtextil.messefrankfurt.com/frankfurt/en.html"]] },
    { date: "2027-02-17", until: "2027-02-20", dateText: "17–20 February 2027", place: "New Delhi, India", title: "Bharat Tex", what: "India's global textile expo, from fibre to finished products.", mats: ["polyester", "cotton", "bast", "mmcf", "wool"], uses: ["home", "rug", "bedding"], src: [["Embassy of India", "https://www.indianembassynetherlands.gov.in/section/forthcomming/4th-edition-of-bharat-tex-the-global-textile-expo-at-bharat-mandapam-pragati-maidan-new-delhi-from-17-to-20-february-2027/"]] },
    { date: "2027-02-23", until: "2027-02-25", dateText: "23–25 February 2027", place: "Milan, Italy", title: "Lineapelle", what: "International fair for leather and materials.", mats: ["leather"], uses: ["sofas"], src: [["Lineapelle", "https://www.lineapelle-fair.it/en/lineapelle-fair"]] },
    { date: "2027-03-10", until: "2027-08-27", dateText: "10–12 March and 25–27 August 2027", place: "Shanghai, China", title: "Intertextile Shanghai Home Textiles", what: "Asia's leading home textiles fair. The August edition is the larger one.", mats: ["polyester", "synth", "cotton", "bast", "down", "mmcf", "wool"], uses: ["home", "bedding", "sofas"], src: [["Spring edition", "https://intertextile-shanghai-hometextiles-spring.hk.messefrankfurt.com/shanghai/en.html"], ["Autumn edition", "https://intertextile-shanghai-hometextiles-autumn.hk.messefrankfurt.com/shanghai/en.html"]] },
    { date: "2027-03-18", until: "2027-03-31", dateText: "18–21 and 28–31 March 2027", place: "Guangzhou, China", title: "CIFF and interzum guangzhou", what: "China's main furniture fair. The supplier fair for foam, covers and machinery runs on 28–31 March.", mats: ["foam", "polyester", "pp", "leather"], uses: ["mattress", "sofas"], src: [["CIFF", "https://www.cifffurniturefair.com/landing-page/"], ["interzum guangzhou", "https://www.interzum-guangzhou.com/about/"]] },
    { date: "2027-05-11", until: "2027-05-14", dateText: "11–14 May 2027", place: "Cologne, Germany", title: "interzum", what: "World fair for furniture and mattress suppliers, including foams and covers.", mats: ["foam", "polyester", "pp", "leather"], uses: ["mattress", "sofas"], src: [["interzum", "https://www.interzum.com/"]] },
    { date: "2027-05-26", until: "2027-05-28", dateText: "26–28 May 2027", place: "Shanghai, China", title: "DOMOTEX asia/CHINAFLOOR", what: "Asia's main fair for carpets, rugs and flooring.", mats: ["polyester", "synth", "pp", "bast", "wool", "cotton"], uses: ["rug"], src: [["DOMOTEX asia", "https://www.domotexasiachinafloor.com/en/"]] },
    { date: "2027-06-16", until: "2027-06-17", dateText: "16–17 June 2027", place: "Brussels, Belgium", title: "Textiles Recycling Expo", what: "International fair and conference on textile recycling.", mats: ["polyester", "synth", "cotton", "pp", "bast", "mmcf", "wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"], src: [["EURATEX", "https://euratex.eu/news/textiles-recycling-expo-2026-builds-on-successful-debut-with-record-attendance-global-participation-and-expanded-industry-collaboration/"]] },
    { date: "2027-09-01", until: "2027-09-03", dateText: "1–3 September 2027", place: "Shanghai, China", title: "All China Leather Exhibition", what: "China's main leather fair.", mats: ["leather"], uses: ["sofas"], src: [["World Footwear", "https://www.worldfootwear.com/news/acle-2026-records-all-time-high-in-visits/11799.html"]] },
    { date: "2027-09-16", until: "2027-09-22", dateText: "16–22 September 2027", place: "Hannover, Germany", title: "ITMA", what: "The world's largest textile machinery fair, held every four years. Includes recycling and research areas.", mats: ["polyester", "synth", "cotton", "pp", "bast", "mmcf", "wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"], src: [["Deutsche Messe", "https://www.messe.de/en/messen/details/itma-2027"]] }
  ],

  /* ------------------------------------------------ LEGAL TRACKER: WORLDWIDE */
  legal: [
    {
      region: "EU", title: "Limit on PFHxA, a group of PFAS (REACH)", status: "Adopted", date: "2027-10-10", dateLabel: "Applies to home textiles from",
      what: "Regulation 2024/2462 limits PFHxA and related substances. Clothing and footwear have been covered since 10 October 2026. Other textiles, leather, fur and hides for consumers follow on 10 October 2027.",
      why: "Concerns water- and stain-repellent finishes, for example on upholstery, tablecloths and outdoor cushions. Ask suppliers now which finish they use.",
      materials: ["All textiles", "Leather"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "secondary",
      src: [["EU regulation 2024/2462", "https://eur-lex.europa.eu/eli/reg/2024/2462/oj"], ["Adherent", "https://www.adherent.com/blog/pfas-in-textiles-recent-developments-in-the-eu/"], ["Mondaq", "https://www.mondaq.com/unitedstates/environmental-law/1854170/new-eu-pfhxa-limits-take-effect-amid-expanding-pfas-rules-for-apparel-and-textiles"]]
    },
    {
      region: "EU", title: "France: ban on PFAS in textiles", status: "In force", date: "2030-01-01", dateText: "2030", dateLabel: "Wider scope from",
      what: "Since 1 January 2026 France bans PFAS in clothing, footwear and waterproofing products. In 2030 the ban is set to widen to other textiles.",
      why: "Goes further than EU law, so the finish of all textiles sold in France needs checking before 2030.",
      materials: ["All textiles"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "secondary",
      src: [["Adherent", "https://www.adherent.com/blog/pfas-in-textiles-recent-developments-in-the-eu/"]]
    },
    {
      region: "North America", title: "New Hampshire: ban on PFAS in rugs and upholstery", status: "Adopted", date: "2027-01-01", dateLabel: "Applies from",
      what: "The US state bans PFAS that were added on purpose in carpets and rugs, upholstered furniture, textile furnishings and textile treatments.",
      why: "Ask suppliers for written confirmation for goods sold in the USA. Colorado and other states have similar rules.",
      materials: ["All textiles", "Leather"], uses: ["home", "rug", "sofas"], check: "secondary",
      src: [["Eurofins overview", "https://sustainabilityservices.eurofins.com/news/pfas-regulations-overview-2026-for-consumer-products/"]]
    },
    {
      region: "EU", title: "EU–India free trade agreement", status: "In preparation", date: "2027-06-30", dateText: "Summer 2027", dateLabel: "Planned start",
      what: "Signed on 16 December 2026. EU duties of up to 12% on Indian textiles, including home textiles, and all EU duties on Indian leather end when it takes effect. The European Parliament still has to agree.",
      why: "Goods must meet the rules of origin to be duty-free, so ask Indian suppliers now whether theirs will.",
      materials: ["All textiles", "Leather"], uses: ["home", "sofas"], check: "secondary",
      src: [["European Commission", "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india/eu-india-agreements_en"], ["FashionUnited", "https://fashionunited.uk/news/business/india-and-eu-sign-landmark-free-trade-agreement-eliminating-duties-on-textiles-apparel-and-leather/2026121891908"]]
    },
    {
      region: "EU", title: "Ban on vague green claims and labels", status: "In force", date: "2026-09-27", dateLabel: "Applies since",
      what: "Directive 2024/825 bans general claims such as \"eco-friendly\", \"green\" or \"climate friendly\" unless excellent performance is proven. Sustainability labels need a certification scheme or a public authority behind them. Claims of climate neutrality based on offsets are banned. Some countries are late with their national law. The separate Green Claims Directive is being withdrawn.",
      why: "Affects product names, labels, websites and catalogues for every category. Words like \"sustainable\" now need proof next to them.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["EU directive", "https://eur-lex.europa.eu/eli/dir/2024/825/oj"], ["ESG Today on the withdrawn directive", "https://www.esgtoday.com/eu-commission-scraps-green-claims-directive/"]]
    },
    {
      region: "UK", title: "Fines for misleading green claims", status: "In force", date: "2025-04-06", dateLabel: "Since",
      what: "The competition authority CMA can fine companies up to 10% of their global turnover without going to court. In January 2026 it explained that brands, retailers, manufacturers and suppliers can all be responsible for the same claim.",
      why: "A shop can be liable for a claim that a supplier put on the product. Ask for the evidence first.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["CMA on supply chains", "https://www.gov.uk/government/publications/making-green-claims-getting-it-right-across-the-supply-chain"], ["CMA on fines", "https://www.gov.uk/government/news/cma-to-boost-consumer-and-business-confidence-as-new-consumer-protection-regime-comes-into-force"]]
    },
    {
      region: "EU", title: "Supply chain due diligence (CSDDD)", status: "Adopted", date: "2029-07-26", dateLabel: "Applies from",
      what: "Very large companies must find and address human rights and environmental harm in their supply chains. After the changes of February 2026 it covers companies with more than 5,000 employees and €1.5 billion turnover.",
      why: "Fewer companies are covered than first planned, but large retailers will still ask their suppliers for information on working conditions.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["EU directive 2026/470", "https://eur-lex.europa.eu/eli/dir/2026/470/oj/eng"]]
    },
    {
      region: "Asia", title: "China: new standard for down and feather", status: "In force", date: "2026-09-01", dateLabel: "Since",
      what: "GB/T 17685-2026 replaces the version from 2016. It sets separate quality requirements for new and for recycled down, and new labelling rules.",
      why: "Recycled down now has its own quality rules in the largest producing country. Update test and label requirements for goods sold there.",
      materials: ["Down and feather"], uses: ["bedding", "sofas"], check: "secondary",
      src: [["SGS", "https://www.sgs.com/en-hk/news/2026/05/safeguards-06226-china-releases-updated-national-standard-gb-t-17685-2026-down-and-feather"]]
    },
    {
      region: "EU", title: "Dumping case on mattresses from China and Türkiye", status: "In preparation", date: "2027-07-27", dateLabel: "Provisional duties by",
      what: "The Commission opened the investigation on 27 November 2026 and has up to 14 months to finish it. Provisional duties are possible within eight months. Imports will be registered, so duties may later be charged on them as well. The complaint claims dumping of 137–193% for China and 161–180% for Türkiye.",
      why: "Could raise the cost of mattresses from both countries, including deliveries made during the investigation.",
      materials: ["All materials"], uses: ["mattress"], check: "official",
      src: [["Official Journal", "https://eur-lex.europa.eu/eli/C/2026/6281/oj/eng"], ["PUdaily", "https://www.pudaily.com/news/68545/from-polyols-to-mattresses-europe-expands-its-anti-dumping-offensive"]]
    },
    {
      region: "EU", title: "When recycled textiles stop being waste", status: "In preparation", date: null, dateText: "No date yet", dateLabel: "Commission proposal",
      what: "The EU's research centre published its technical proposals in November 2026. They set out when material from textile recycling is no longer legally waste, for both mechanical and chemical recycling.",
      why: "One rule for all EU countries would make it easier to buy and move recycled textile fibre.",
      materials: ["All textiles"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "secondary",
      src: [["Renewable Carbon News on the JRC report", "https://renewable-carbon.eu/news/eu-wide-end-of-waste-criteria-for-recycling-of-textile-and-textile-related-waste/"]]
    },
    {
      region: "North America", title: "US plan for higher duties on 14 economies", status: "Proposal", date: "2027-01-05", dateLabel: "Comments close",
      what: "The US trade office announced the plan on 25 November 2026; the official notices followed on 3 December. Goods from China would pay up to 20%, from Bangladesh, Cambodia and Indonesia 18%, and from the EU 15% in total. If talks fail, that could rise to 40% for China, 25% for Cambodia and Indonesia, and 20% for Bangladesh and the EU. India would pay up to 25%, or 17% with the trade deal outlined on 14 December. Vietnam would pay up to 35%, or 20% with a deal. Section 301 duties already in force are deducted, but China's older duties over intellectual property come on top. Some goods are exempt. Hearings start on 25 January 2027.",
      why: "Could raise the cost of rugs, home textiles and covers sold in the USA, and change which country is cheapest. A reduced rate for a set volume of textiles is also under discussion.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["Davis Wright Tremaine, dates and table of rates", "https://www.dwt.com/insights/2026/12/ustr-proposes-section-301-excess-capacity-tariffs"], ["India", "https://www.federalregister.gov/documents/2026/12/03/2026-24550/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"], ["China", "https://www.federalregister.gov/documents/2026/12/03/2026-24549/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"], ["Vietnam", "https://www.federalregister.gov/documents/2026/12/03/2026-24545/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"], ["Bangladesh", "https://www.federalregister.gov/documents/2026/12/03/2026-24548/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"], ["EU", "https://www.federalregister.gov/documents/2026/12/03/2026-24543/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"], ["Business Upturn on the India deal", "https://businessupturn.com/trade-policy/india/india-us-interim-trade-agreement-joint-statement-140-words-17-percent/"]]
    },
    {
      region: "North America", title: "US duty on upholstered wooden furniture", status: "Adopted", date: "2027-01-01", dateLabel: "Applies from",
      what: "The import duty rises from 25% to 30%. It is capped at 10% for the UK and at 15% in total for the EU and Japan. Countries that reach an agreement with the USA are exempt from the increase. No change to the date was found in the Federal Register by 29 December 2026.",
      why: "Sofas and chairs with a wooden frame get more expensive to import, above all from China and Vietnam. The increase was already postponed once, on 31 December 2025.",
      materials: ["All materials"], uses: ["sofas"], check: "official",
      src: [["Proclamation on the new date", "https://www.federalregister.gov/documents/2026/01/09/2026-00327/amendments-to-adjusting-imports-of-timber-lumber-and-their-derivative-products-into-the-united"], ["Original proclamation", "https://www.federalregister.gov/documents/2025/10/06/2025-19482/adjusting-imports-of-timber-lumber-and-their-derivative-products-into-the-united-states"]]
    },
    {
      region: "UK", title: "Waste sofas with banned flame retardants", status: "In force", date: "2026-07-29", dateLabel: "Guidance updated",
      what: "In England, waste upholstered seating that contains banned flame retardants (POPs) must be kept apart and destroyed by burning. Landfill and recycling are not allowed. The chemicals are often found in the foam and on the back of covers.",
      why: "Blocks recycling of old sofa foam and covers in England, and makes take-back more expensive.",
      materials: ["Foam", "Polyester", "Cotton"], uses: ["sofas"], check: "official",
      src: [["Environment Agency", "https://www.gov.uk/guidance/manage-waste-upholstered-domestic-seating-containing-pops"]]
    },
    {
      region: "EU", title: "Limit on brominated flame retardants (REACH)", status: "In preparation", date: null, dateText: "Proposal due", dateLabel: "December 2026",
      what: "The EU chemicals agency was expected to propose a restriction on certain brominated flame retardants in December 2026. It would cover textile products, among others. No confirmation was found that the proposal has been submitted.",
      why: "Could affect flame-retardant covers and curtains, for example for hotels and offices.",
      materials: ["Polyester", "Cotton"], uses: ["home", "sofas"], check: "secondary",
      src: [["GPC on the EU roadmap", "https://gpcgateway.com/news/detail/eu-publishes-updated-reach-restrictions-roadmap/MjY1Mg%3D%3D"]]
    },
    {
      region: "North America", title: "US hemp definition: stricter THC test", status: "In force", date: "2026-12-11", dateLabel: "Since",
      what: "Hemp is now judged on total THC, still with a limit of 0.3%. Hemp grown for fibre stays legal and is named separately in the law. A farm law signed on 23 December 2026 also allows simpler testing for it, once states have changed their plans.",
      why: "Fibre supply can continue. Ask US suppliers for updated licence and laboratory papers for the 2027 crop.",
      materials: ["Hemp"], uses: ["home", "rug", "sofas"], check: "secondary",
      src: [["Congressional Research Service", "https://www.everycrsreport.com/files/2026-08-17_IF13136_1b80e346d4fd8190b95ec2a66e5cf8fcb027c735.html"], ["HFGA grower guidance", "https://hfga.io/en/news/federal-hemp-definition-december-2026-fiber-grain-growers/"], ["WeedPress on the farm law", "https://weedpress.org/2026/12/23/farm-bill-hr-11270-sec-10005-hemp-overhaul-reversed-thc-threshold/"]]
    },
    {
      region: "EU", title: "Hemp in the EU farm market rules", status: "Proposal", date: null, dateText: "No date yet", dateLabel: "Decision pending",
      what: "Raw hemp, seeds and other plant parts would be covered by EU market rules if they come from certified varieties with at most 0.3% THC.",
      why: "Clearer rules for growers could make more European hemp available. National laws would still apply.",
      materials: ["Hemp"], uses: ["home", "rug", "sofas"], check: "secondary",
      src: [["Cannigma", "https://cannigma.com/weekly-review/crop-or-drug-europe-and-america-part-ways-on-hemp/"]]
    },
    {
      region: "North America", title: "US import duties on goods from 60 economies", status: "In force", date: "2026-07-24", dateLabel: "Since",
      what: "Section 301 duties of 10% or 12.5% apply. India and Pakistan pay 10%, EU goods 10% in total. A tariff tracker puts rugs from China at 37.5% in total, together with older duties.",
      why: "Changes which origin is cheapest for rugs and textiles sold in the USA.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["Federal Register", "https://www.federalregister.gov/citation/91-FR-47318"], ["Tariffs Tool on rugs", "https://www.tariffstool.com/tariffs-on-carpets-from-china"]]
    },
    {
      region: "Global", title: "Materials Matter Standard replaces GRS, RCS and RWS", status: "Voluntary standard", date: "2026-12-31", dateLabel: "Starts",
      what: "Textile Exchange's new standard takes over from the recycled content and responsible wool standards. It becomes mandatory for certified companies on 31 December 2027.",
      why: "Suppliers with recycled or wool certificates must switch during 2027. The down (RDS) and organic cotton (OCS) standards are not affected.",
      materials: ["Polyester", "Polypropylene", "Other synthetics", "Cotton", "MMCF", "Wool"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "secondary",
      src: [["Textile School", "https://www.textileschool.com/42395/grs-to-materials-matter-standard/"], ["Textile Exchange", "https://textileexchange.org/materials-matter-standards-transition/"]]
    },
    {
      region: "EU", title: "Deforestation Regulation (EUDR)", status: "Adopted", date: "2026-12-30", dateLabel: "Applies from",
      what: "Covers wood and natural rubber among other goods. Leather and hides were removed in September 2026. Micro and small operators generally get a later start.",
      why: "Affects wooden sofa frames. Leather suppliers no longer need EUDR data, although a review is planned for 2030.",
      materials: ["Leather"], noDeadline: ["leather"], uses: ["sofas"], check: "official",
      src: [["Regulation 2025/2650", "https://eur-lex.europa.eu/eli/reg/2025/2650/oj"], ["Leather removal, 2026/2102", "https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj"]]
    },
    {
      region: "North America", title: "California AB 1059: fibreglass and flame retardants", status: "Adopted", date: "2027-01-01", dateLabel: "Applies from",
      what: "Bans textile fibreglass in new mattresses and upholstered furniture. Limits on flame retardant chemicals extend from foam to all mattress layers.",
      why: "Fire barriers in mattresses for the US market may need a new material.",
      materials: ["Foam", "Polyester"], uses: ["mattress", "sofas"], check: "secondary",
      src: [["Sleep Products Association", "https://sleepproducts.org/2026/08/california-fr-restrictions-coming-into-effect-1-1-2027-are-you-ready/"]]
    },
    {
      region: "North America", title: "California SB 707: producer responsibility for textiles", status: "In force, rules pending", date: "2027-01-12", dateLabel: "Next workshop",
      what: "Producers had to join the approved organisation, Landbell USA, by 1 July 2026. Detailed rules take effect no earlier than 1 July 2028.",
      why: "Broader than the EU list: it names bedding, pillows, curtains, towels, blankets and tablecloths.",
      materials: ["All textiles"], uses: ["home", "bedding"], check: "official",
      src: [["CalRecycle", "https://calrecycle.ca.gov/epr/textiles/"]]
    },
    {
      region: "EU", title: "ESPR ecodesign rules for textiles", status: "In preparation", date: "2027-03-09", dateLabel: "Consultation closes",
      what: "Final draft studies came out on 8 December 2026, and a consultation on apparel opened on 15 December. Adoption is planned for 2027.",
      why: "The work so far covers apparel. There is no confirmation that home textiles are included, so this consultation is the place to raise it.",
      materials: ["All textiles"], uses: ["home"], check: "secondary",
      src: [["EU working plan", "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187"], ["Consultation news", "https://ouispeakfashion.com/european-commission-textile-ecodesign-consultation-circular-economy-act"], ["Study summary", "https://www.usetappr.com/blog/jrc-textiles-final-draft-study/"]]
    },
    {
      region: "EU", title: "Producer responsibility for textiles", status: "Adopted", date: "2027-06-17", dateLabel: "National laws due",
      what: "Producers will pay for collection and recycling. National schemes must run by 17 April 2028.",
      why: "Blankets, bed linen, table linen and curtains are covered. Carpets are not listed. Mattresses are optional per country. Duvets and pillows also appear to fall outside.",
      materials: ["All textiles"], uses: ["home", "mattress", "rug", "bedding"], check: "official",
      src: [["Directive 2025/1892", "https://eur-lex.europa.eu/eli/dir/2025/1892/oj"]]
    },
    {
      region: "Asia", title: "China: new fibre content labelling standard", status: "Adopted", date: "2027-08-01", dateLabel: "Applies from",
      what: "GB/T 29862-2026 replaces the 2013 standard for stating fibre content on textile labels.",
      why: "Labels for products sold in China need a check before August 2027.",
      materials: ["All textiles"], uses: ["home", "rug", "bedding"], check: "secondary",
      src: [["SGS", "https://www.sgs.com/en/news/2026/08/safeguards-11126-china-releases-updated-national-standard-for-textiles-gb-t-29862-2026"]]
    },
    {
      region: "EU", title: "Forced Labour Regulation", status: "Adopted", date: "2027-12-14", dateLabel: "Applies from",
      what: "Products made with forced labour may not be sold in the EU or exported from it.",
      why: "Applies to every material and origin. Cotton traceability is the most obvious place to start.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["Regulation 2024/3015", "https://eur-lex.europa.eu/eli/reg/2024/3015/oj"]]
    },
    {
      region: "EU", title: "ESPR ecodesign rules for furniture", status: "In preparation", date: "2028-12-31", dateText: "2028", dateLabel: "Planned adoption",
      what: "The preparatory study is under way. The furniture industry sent its first input in July 2026.",
      why: "Will set requirements for sofas and chairs, probably including durability, repair and a digital product passport.",
      materials: ["All materials"], uses: ["sofas"], check: "official",
      src: [["EU working plan", "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187"], ["EFIC input", "https://www.efic.eu/efic-input-espr-questionnaire-preparatory-study-for-furniture"]]
    },
    {
      region: "EU", title: "ESPR ecodesign rules for mattresses", status: "In preparation", date: "2029-12-31", dateText: "2029", dateLabel: "Planned adoption",
      what: "Mattresses are a separate product group in the EU working plan, one year after furniture.",
      why: "The plan points to longer life, less waste and better use of materials.",
      materials: ["Foam", "Polyester", "Cotton"], uses: ["mattress"], check: "official",
      src: [["EU working plan", "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187"]]
    },
    {
      region: "EU", title: "Circular Economy Act", status: "Proposal", date: null, dateText: "Expected 2027", dateLabel: "Parliament and Council",
      what: "Proposed on 15 December 2026. Would harmonise producer responsibility schemes and the rules for when waste becomes a product again.",
      why: "Could make it easier to move textile waste and recycled fibre between EU countries.",
      materials: ["All materials"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "secondary",
      src: [["Bergeson & Campbell", "https://www.lawbc.com/european-commission-proposes-circular-economy-act-to-strengthen-eu-market-for-secondary-raw-materials-and-harmonize-waste-requirements/"]]
    },
    {
      region: "EU", title: "Restriction of all PFAS chemicals", status: "In preparation", date: null, dateText: "No date yet", dateLabel: "Commission proposal",
      what: "The EU chemicals agency has finished its scientific review, and the file is with the Commission.",
      why: "Affects water- and stain-repellent finishes on upholstery, tablecloths and rugs.",
      materials: ["All textiles"], uses: ["home", "rug", "sofas"], check: "secondary",
      src: [["National Law Review", "https://natlawreview.com/article/eu-wide-pfas-restrictions-move-forward-under-reach-potential-implications"]]
    },
    {
      region: "EU", title: "Textile Labelling Regulation, revision", status: "Delayed", date: null, dateText: "No date yet", dateLabel: "Commission proposal",
      what: "A proposal was planned for spring 2026. None had been found by October 2026.",
      why: "The current fibre label rules stay in force until then.",
      materials: ["All textiles"], uses: ["home", "rug", "bedding"], check: "secondary",
      src: [["European Commission", "https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/review-regulation-eu-10072011_en"], ["Checkedsource", "https://checkedsource.com/en/guides/eu-textile-labelling/"]]
    },
    {
      region: "UK", title: "Fire safety of upholstered furniture", status: "Proposal", date: null, dateText: "Awaiting response", dateLabel: "UK government",
      what: "The consultation closed on 23 June 2026. It proposes replacing the open-flame test with a smoulder test. The government was still analysing the answers on 29 December 2026.",
      why: "Could sharply reduce the need for flame retardants in foam and covers sold in the UK.",
      materials: ["Foam", "Polyester", "Cotton"], uses: ["mattress", "sofas"], check: "official",
      src: [["UK government", "https://www.gov.uk/government/consultations/product-regulation-fire-safety-of-domestic-upholstered-furniture"], ["The Furniture Magazine", "https://www.thefurnituremagazine.com/articles/furniture-fire-safety-regulations-reform-2026"], ["Furniture Makers' Company", "https://www.furnituremakers.org.uk/news/government-launches-consultation-on-fire-safety-of-upholstered-furniture"]]
    },
    {
      region: "Asia", title: "India: duties on jute goods from Bangladesh", status: "In force", date: "2026-12-26", dateLabel: "New duty since",
      what: "A new five-year duty of about $102–140 per tonne (€95–131) comes on top of anti-dumping duties of up to $445 per tonne (€416).",
      why: "Bangladesh and India grow almost all jute, so trade between them affects prices for rugs everywhere.",
      materials: ["Jute"], uses: ["home", "rug"], check: "secondary",
      src: [["Prothom Alo", "https://en.prothomalo.com/business/local/xzk4d2ivos"], ["The Daily Star", "https://www.thedailystar.net/business/economy/news/india-slaps-new-anti-dumping-duties-bangladesh-jute-goods-4285456"]]
    },
    {
      region: "EU", title: "Formaldehyde limit for furniture (REACH)", status: "In force", date: "2026-08-06", dateLabel: "Since",
      what: "Furniture and wood-based articles may release at most 0.062 mg/m³. The limit is 0.080 mg/m³ for other articles, with some exceptions.",
      why: "Applies to complete sofas and beds, not only to wood panels.",
      materials: ["All materials"], uses: ["mattress", "sofas"], check: "official",
      src: [["Regulation 2023/1464", "https://eur-lex.europa.eu/eli/reg/2023/1464/oj"]]
    },
    {
      region: "Asia", title: "China: rules for fillings and recycled fibres", status: "In force", date: "2026-07-01", dateLabel: "Since",
      what: "Order 119 and standard GB 18383-2025 cover quilts, pillows, cushions, mattresses and sofas. Recycled content must be shown on the label.",
      why: "In products for infants, recycled polyester is the only recycled chemical fibre allowed as filling.",
      materials: ["Polyester", "Down and feather", "Cotton"], uses: ["mattress", "bedding", "sofas"], check: "secondary",
      src: [["Bureau Veritas", "https://www.cps.bureauveritas.com/newsroom/china-new-measures-supervision-and-management-fiber-product-quality"]]
    },
    {
      region: "North America", title: "US ban on goods linked to Xinjiang (UFLPA)", status: "In force", date: "2026-07-31", dateText: "July 2026", dateLabel: "Last extended",
      what: "The list of banned companies grew to 187, with new names in cotton and garments among others.",
      why: "Cotton origin must be documented all the way back to the fibre for goods entering the USA.",
      materials: ["Cotton"], uses: ["home", "mattress", "rug", "bedding", "sofas"], check: "official",
      src: [["US State Department", "https://www.state.gov/releases/office-of-the-spokesperson/2026/07/additions-to-the-uyghur-forced-labor-prevention-act-entity-list"]]
    },
    {
      region: "Asia", title: "Bangladesh: export control on raw jute", status: "In force", date: "2025-09-30", dateText: "September 2025", dateLabel: "Since",
      what: "Raw jute can only be exported with government approval. Finished jute goods are not affected.",
      why: "Favours buying yarn or finished rugs from Bangladesh over spinning elsewhere.",
      materials: ["Jute"], uses: ["home", "rug"], check: "secondary",
      src: [["PACRA jute study 2026", "https://www.pacra.com/view/storage/app/Jute%20sector%20report%202026_1791874313.pdf"]]
    }
  ],

  /* ------------------------------------------------ LEFT OUT ON PURPOSE */
  held: [
    ["India's quality rules for imported polyester yarn", "Sources disagree on whether the rules are withdrawn or back in force after court rulings in 2026."],
    ["Producer responsibility in Australia, Japan, South Korea, Türkiye, Pakistan, Bangladesh and Vietnam", "Australia has a voluntary scheme for clothing. For the others no law in force was found yet. That does not mean there is nothing."],
    ["China's plan for textile recycling, 2026–2030", "The five-year plan mentions textiles, but only a summary was checked, not the official text."]
  ]
};
