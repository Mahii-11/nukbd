// Content for the Notice page (/notice): tender / ToR notices, newest first. `date` is the full text shown in the middle column.
// File links are "#" until the real documents are supplied. Original typos ("Re-Rxcavation", "Re-excvation", "Sylhe") are kept.

const d = (when) => `Last date for Submission “${when}”`;

export const notices = {
  title: "NOTICE",
  items: [
    ["Tender Documents for EARN Project", d("11 November 2026")],
    ["Tender Documents for ECCCP-Drought Project", d("Please refer to the individual tender document.")],
    ["Re-tender Documents Chattogram Venue Food Accommodation", d("30 June 2026")],
    ["Re-tender Documents Sylhe Venue-Food Accommodation", d("30 June 2026")],
    ["Tender Schedule Goods Printing MCP 2026-2027", "Sample Copy Available Here"],
    ["Tender Schedule Goods Printing Format Register MCP 2026-2027", d("08 June 2026")],
    ["Tender Documents Sylhe Venue-Food Accommodation", d("03 May 2026")],
    ["Tender Documents Khulna Venue Food Accommodation", d("03 May 2026")],
    ["Tender Documents Chattogram Venue Food Accommodation", d("03 May 2026")],
    ["Tender Documents Barisal Venue Food Accommodation", d("03 May 2026")],
    ["RFQ of Solar Irrigation Pump Installation of HEIFER Project at Puthia, Rajshahi", d("12 April 2026")],
    ["Re-excavation of 8 Km Khal in Rajshahi District", d("09 March 2026")],
    ["4 Nos Pond Re-Rxcavation", d("23 February 2026")],
    ["4 nos pond Re-excavation with RCC stair", d("03 March 2026")],
    ["4 nos pond Re-excvation with RCC Stair", d("03 March 2026")],
    ["4 nos Pond re-excavation with RCC stair", d("04 March 2026")],
    ["4 nos pond Re-Excavation with RCC Stair", d("03 March 2026")],
    ["4 Nos Pond Re-Excavation", d("04 March 2026")],
    ["ToR for the UN Women study on RPO analysis", d("07 December 2025")],
    ["IFT_WAVE_25-26_GCF_Pond_304", d("11 December 2025")],
    ["IFT_WAVE_25-26_GCF_Pond_303", d("11 December 2025")],
    ["IFT_WAVE_25-26_GCF_Pond_302", d("11 December 2025")],
    ["WAVE Safe Meat and Dairy ToR for Endline Study", d("25 September 2025")],
    ["Invitation for GETCA Tender (IFT) Works for Fixed Assets", d("13 May, 2025")],
    ["Invitation for ECCCP Tender (IFT) Works for Canal", d("27 April, 2025")],
    ["Invitation for BGVCS Tender (IFT) Works for Warehouse", d("27 April, 2025")],
    ["Procurement Enlistment Notice", d("27 February, 2025")],
    ["Invitation for ECCCP Tender (IFT)", d("11 February, 2025")],
    ["Invitation for Tender (IFT)", d("12 December, 2024")],
    ["Request for Proposal ELMC Consultant Training of LNOB Coalition 5 Sep 2022", d("15 September, 2022")],
    ["Schedule of Mujib Borsho Celebration", ""],
    ["Tender Schedule on RESPONSE Project", d("4 March 2021")],
    ["Tender Schedule on Capacity Assessment of Finance & Accounts and Admin & HR Division", d("11 March 2021")],
  ].map(([title, date]) => ({ title, date, file: "#" })),
};
