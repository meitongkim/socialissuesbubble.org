/* @ds-bundle: {"format": 4, "namespace": "SIB", "components": [{"name": "Icon"}, {"name": "Logo"}, {"name": "PublicationLabel"}, {"name": "Button"}, {"name": "IconButton"}, {"name": "TextLink"}, {"name": "Tag"}, {"name": "TopicFilter"}, {"name": "Dropdown"}, {"name": "SectionHeader"}, {"name": "Ticker"}, {"name": "IssueBubble"}, {"name": "IssueMap"}, {"name": "SiteHeader"}, {"name": "MobileMenu"}, {"name": "Breadcrumbs"}, {"name": "Pagination"}, {"name": "Tabs"}, {"name": "Accordion"}, {"name": "Modal"}, {"name": "TextField"}, {"name": "SearchField"}, {"name": "Select"}, {"name": "Checkbox"}, {"name": "Notice"}, {"name": "NewsletterForm"}, {"name": "ImagePlaceholder"}, {"name": "ImageFigure"}, {"name": "Gallery"}, {"name": "VideoEmbed"}, {"name": "ArticleCard"}, {"name": "ResearchCard"}, {"name": "PodcastCard"}, {"name": "AuthorCard"}, {"name": "EventCard"}, {"name": "PullQuote"}, {"name": "BigQuestion"}, {"name": "FootnoteRef"}, {"name": "Footnotes"}, {"name": "Citation"}, {"name": "BarChart"}, {"name": "ProgressRing"}, {"name": "ReadingProgress"}, {"name": "AudioPlayer"}, {"name": "EmptyState"}, {"name": "LoadingState"}, {"name": "ErrorState"}, {"name": "NotFound"}, {"name": "Footer"}, {"name": "BubbleCursor"}, {"name": "VisuallyHidden"}]} */
/* eslint-disable */
import * as React from 'react';
import { createElement } from '../lib/links';
var __SIB;
(function () {
var ICONS = {"home": "<path d=\"M3.5 11 12 4l8.5 7\"/><path d=\"M6 9.5V20h12V9.5\"/><circle cx=\"12\" cy=\"15.25\" r=\"2.25\"/>", "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.25 15.25 20.5 20.5\"/>", "menu": "<path d=\"M4 8h16\"/><path d=\"M4 16h10\"/><circle cx=\"18.5\" cy=\"16\" r=\"1.5\"/>", "close": "<path d=\"M6 6l12 12\"/><path d=\"M18 6 6 18\"/>", "arrow-left": "<path d=\"M19 12H5\"/><path d=\"M11 6l-6 6 6 6\"/>", "arrow-right": "<path d=\"M5 12h14\"/><path d=\"M13 6l6 6-6 6\"/>", "external-link": "<path d=\"M14 4h6v6\"/><path d=\"M20 4l-8.5 8.5\"/><path d=\"M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10\"/>", "bookmark": "<path d=\"M6.5 4.5A.5.5 0 0 1 7 4h10a.5.5 0 0 1 .5.5V20L12 16l-5.5 4z\"/>", "share": "<circle cx=\"6\" cy=\"12\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><circle cx=\"18\" cy=\"18\" r=\"2.5\"/><path d=\"M8.25 10.85l7.5-3.7\"/><path d=\"M8.25 13.15l7.5 3.7\"/>", "download": "<path d=\"M12 4v11\"/><path d=\"M7 10.5l5 5 5-5\"/><path d=\"M5 20h14\"/>", "play": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M10.25 8.75v6.5l5-3.25z\"/>", "pause": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M10 9v6\"/><path d=\"M14 9v6\"/>", "volume": "<path d=\"M4 9.5h3.5L12 6v12l-4.5-3.5H4z\"/><path d=\"M15.5 9.5a3.5 3.5 0 0 1 0 5\"/><path d=\"M18 7a7 7 0 0 1 0 10\"/>", "calendar": "<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14.5\" rx=\"2\"/><path d=\"M4 10h16\"/><path d=\"M8.5 3.5v4\"/><path d=\"M15.5 3.5v4\"/><circle cx=\"12\" cy=\"15\" r=\"1.5\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>", "author": "<circle cx=\"12\" cy=\"8.5\" r=\"3.75\"/><path d=\"M5 20a7 7 0 0 1 14 0\"/>", "email": "<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M4.5 7.5 12 13l7.5-5.5\"/>", "filter": "<path d=\"M4 7h9\"/><path d=\"M17 7h3\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><path d=\"M4 17h3\"/><path d=\"M11 17h9\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/>", "sort": "<path d=\"M8 5v14\"/><path d=\"M4.5 8.5 8 5l3.5 3.5\"/><path d=\"M16 19V5\"/><path d=\"M12.5 15.5 16 19l3.5-3.5\"/>", "more": "<circle cx=\"5.5\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/>", "citation": "<circle cx=\"7.5\" cy=\"14\" r=\"3\"/><path d=\"M4.5 14c0-3.6 1.6-6.2 4.75-7.75\"/><circle cx=\"16.5\" cy=\"14\" r=\"3\"/><path d=\"M13.5 14c0-3.6 1.6-6.2 4.75-7.75\"/>", "footnote": "<path d=\"M4 8h9\"/><path d=\"M4 12h9\"/><path d=\"M4 16h14\"/><circle cx=\"18\" cy=\"7.5\" r=\"2.5\"/>", "link": "<path d=\"M10.5 13.5a3.75 3.75 0 0 1 0-5.3l2.7-2.7a3.75 3.75 0 0 1 5.3 5.3l-1.4 1.4\"/><path d=\"M13.5 10.5a3.75 3.75 0 0 1 0 5.3l-2.7 2.7a3.75 3.75 0 0 1-5.3-5.3l1.4-1.4\"/>", "theme": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path fill=\"currentColor\" d=\"M12 3.5a8.5 8.5 0 0 0 0 17z\"/>", "subscribe": "<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z\"/><path d=\"M10 20.5a2 2 0 0 0 4 0\"/>", "healthcare": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M6.5 12.5h2.25l1.5-3 2.75 6 1.5-3h3\"/>", "education": "<path d=\"M3.5 6.5c3-1 6-1 8.5 1 2.5-2 5.5-2 8.5-1V18c-3-1-6-1-8.5 1-2.5-2-5.5-2-8.5-1z\"/><path d=\"M12 7.5V19\"/>", "inequality": "<circle cx=\"8\" cy=\"13.5\" r=\"4.5\"/><circle cx=\"17.5\" cy=\"16\" r=\"2\"/><path d=\"M3 20h18\"/>", "climate": "<path d=\"M9.5 14.6V5.5a2.5 2.5 0 0 1 5 0v9.1a4 4 0 1 1-5 0z\"/><path d=\"M12 10v7\"/><circle cx=\"12\" cy=\"17.25\" r=\"0.4\"/>", "technology": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3\"/>", "identity": "<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"12\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><path d=\"M6 15.5a3 3 0 0 1 6 0\"/><path d=\"M14.5 10.5h3\"/><path d=\"M14.5 13.5h3\"/>", "culture": "<path d=\"M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.9 2-2s-1-1.4-1-2.4 1-1.6 2-1.6h1.5A4 4 0 0 0 20.5 10.5C20.5 6.6 16.7 3.5 12 3.5z\"/><circle cx=\"8\" cy=\"11.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10.5\" cy=\"7.5\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"7.75\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/>", "governance": "<path d=\"M12 3.5 20 8H4z\"/><path d=\"M6.5 10.5v6.5\"/><path d=\"M10 10.5v6.5\"/><path d=\"M14 10.5v6.5\"/><path d=\"M17.5 10.5v6.5\"/><path d=\"M3.5 20h17\"/>", "politics": "<path d=\"M8.5 12V4h7v8\"/><path d=\"M10.5 8l1.25 1.25 2-2.5\"/><path d=\"M3.5 12h17\"/><path d=\"M5 12v8h14v-8\"/>", "law": "<path d=\"M12 4v16\"/><path d=\"M7 20h10\"/><path d=\"M5 7h14\"/><path d=\"M5 7 2.5 13h5z\"/><path d=\"M19 7l-2.5 6h5z\"/><circle cx=\"12\" cy=\"4.5\" r=\"0.4\"/>", "economics": "<ellipse cx=\"12\" cy=\"7\" rx=\"7\" ry=\"2.5\"/><path d=\"M5 7v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V7\"/><path d=\"M5 12v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5\"/>", "human-rights": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 16.5s-4-2.4-4-5.3a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.9-4 5.3-4 5.3z\"/>", "youth": "<circle cx=\"11\" cy=\"9\" r=\"4\"/><path d=\"M4.5 20a6.5 6.5 0 0 1 13 0\"/><circle cx=\"18.5\" cy=\"4.5\" r=\"1.5\"/>", "community": "<circle cx=\"12\" cy=\"8.75\" r=\"4.5\"/><circle cx=\"8.5\" cy=\"14.75\" r=\"4.5\"/><circle cx=\"15.5\" cy=\"14.75\" r=\"4.5\"/>", "international-affairs": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"3.5\" ry=\"8.5\"/><path d=\"M3.5 12h17\"/>", "media": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M8.5 8.5a5 5 0 0 0 0 7\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M5.6 5.6a9 9 0 0 0 0 12.8\"/><path d=\"M18.4 5.6a9 9 0 0 1 0 12.8\"/>", "research": "<rect x=\"5\" y=\"3.5\" width=\"14\" height=\"17\" rx=\"1.5\"/><path d=\"M9 16.5v-3\"/><path d=\"M12 16.5v-7\"/><path d=\"M15 16.5v-5\"/><circle cx=\"15\" cy=\"7.5\" r=\"0.4\"/>", "perspectives": "<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "dialogues": "<path d=\"M9 4.5a5.5 5.5 0 0 0-4.8 8.2L3.5 16l3.3-.8A5.5 5.5 0 1 0 9 4.5z\"/><path d=\"M16.25 10.1a4.5 4.5 0 0 1 3.55 6.8l.7 2.6-2.6-.7a4.5 4.5 0 0 1-6.3-2.3\"/>", "sib-review": "<rect x=\"5\" y=\"3.5\" width=\"11.5\" height=\"15.5\" rx=\"1\"/><path d=\"M8 21h10a1.5 1.5 0 0 0 1.5-1.5V7\"/><circle cx=\"10.75\" cy=\"9\" r=\"2.5\"/><path d=\"M8 14.5h5.5\"/>", "podcast": "<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"10\" rx=\"3\"/><path d=\"M6 11a6 6 0 0 0 12 0\"/><path d=\"M12 17v3.5\"/><path d=\"M9 20.5h6\"/>", "events": "<path d=\"M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>", "projects": "<path d=\"M12 4 3.5 8.5 12 13l8.5-4.5z\"/><path d=\"M3.5 12.5 12 17l8.5-4.5\"/><path d=\"M3.5 16.5 12 21l8.5-4.5\"/>", "newsletter": "<rect x=\"3.5\" y=\"7\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M4.5 8.5 10.5 13l6-4.5\"/><circle cx=\"19\" cy=\"5.5\" r=\"2.25\"/>"};
ICONS["arrow-up-right"] = "<path d=\"M7 17 17 7\"/><path d=\"M8.5 7H17v8.5\"/>";
var LOGO = {"letters": "M106 0H132C147.46 0 160 12.54 160 28C160 35.06 157.39 41.51 153.07 46.44C160.59 51.79 165.5 60.57 165.5 70.5C165.5 86.79 152.29 100 136 100H106ZM43.4 23.2C41.37 18.93 37.16 16 32.3 16C25.45 16 19.9 21.82 19.9 29C19.9 35.9 25.02 41.54 31.5 41.97V42C50.55 42 66 54.98 66 71C66 87.02 50.55 100 31.5 100C18.76 100 7.63 94.19 1.65 85.56L18.33 77.42C20.85 81.36 25.45 84 30.7 84C38.65 84 45.1 77.96 45.1 70.5C45.1 63.3 39.08 57.41 31.5 57.02V57C14.1 57 0 44.24 0 28.5C0 12.76 14.1 0 31.5 0C43.9 0 54.63 6.49 59.77 15.91ZM74 0H94V100H74ZM126 56V84H132C139.73 84 146 77.73 146 70C146 62.27 139.73 56 132 56ZM126 16V41H128C134.9 41 140.5 35.4 140.5 28.5C140.5 21.6 134.9 16 128 16Z", "ring": "M206 19C206 29.49 197.49 38 187 38C176.51 38 168 29.49 168 19C168 8.51 176.51 0 187 0C197.49 0 206 8.51 206 19ZM197.5 19C197.5 13.2 192.8 8.5 187 8.5C181.2 8.5 176.5 13.2 176.5 19C176.5 24.8 181.2 29.5 187 29.5C192.8 29.5 197.5 24.8 197.5 19Z", "w": 206.0, "h": 100.0, "small_letters": "M112 0H138C153.46 0 166 12.54 166 28C166 35.06 163.39 41.51 159.07 46.44C166.59 51.79 171.5 60.57 171.5 70.5C171.5 86.79 158.29 100 142 100H112ZM43.4 23.2C41.37 18.93 37.16 16 32.3 16C25.45 16 19.9 21.82 19.9 29C19.9 35.9 25.02 41.54 31.5 41.97V42C50.55 42 66 54.98 66 71C66 87.02 50.55 100 31.5 100C18.76 100 7.63 94.19 1.65 85.56L18.33 77.42C20.85 81.36 25.45 84 30.7 84C38.65 84 45.1 77.96 45.1 70.5C45.1 63.3 39.08 57.41 31.5 57.02V57C14.1 57 0 44.24 0 28.5C0 12.76 14.1 0 31.5 0C43.9 0 54.63 6.49 59.77 15.91ZM77 0H97V100H77ZM132 56V84H138C145.73 84 152 77.73 152 70C152 62.27 145.73 56 138 56ZM132 16V41H134C140.9 41 146.5 35.4 146.5 28.5C146.5 21.6 140.9 16 134 16Z", "small_ring": "M214 19C214 29.49 205.49 38 195 38C184.51 38 176 29.49 176 19C176 8.51 184.51 0 195 0C205.49 0 214 8.51 214 19ZM203 19C203 14.58 199.42 11 195 11C190.58 11 187 14.58 187 19C187 23.42 190.58 27 195 27C199.42 27 203 23.42 203 19Z", "sw": 214.0, "sh": 100.0, "sym_ring": "M46 30.83C46 43.54 35.7 53.83 23 53.83C10.3 53.83 0 43.54 0 30.83C0 18.13 10.3 7.83 23 7.83C35.7 7.83 46 18.13 46 30.83ZM34.5 30.83C34.5 24.48 29.35 19.33 23 19.33C16.65 19.33 11.5 24.48 11.5 30.83C11.5 37.19 16.65 42.33 23 42.33C29.35 42.33 34.5 37.19 34.5 30.83Z", "sym_node": "M53.83 7.5C53.83 11.64 50.48 15 46.33 15C42.19 15 38.83 11.64 38.83 7.5C38.83 3.36 42.19 0 46.33 0C50.48 0 53.83 3.36 53.83 7.5Z", "syw": 53.83452224731445, "syh": 53.83452367782593, "sec_text": "M128 104Q109.14 104 98 93.64Q86.86 83.29 86.86 64V40Q86.86 20.71 98 10.36Q109.14 0 128 0Q146.86 0 158 10.36Q169.14 20.71 169.14 40V64Q169.14 83.29 158 93.64Q146.86 104 128 104ZM999.71 102V85.43H1012.86V18.57H999.71V2H1051.14Q1060.29 2 1067.07 5.07Q1073.86 8.14 1077.64 13.79Q1081.43 19.43 1081.43 27.29V28.71Q1081.43 35.57 1078.86 39.93Q1076.29 44.29 1072.79 46.64Q1069.29 49 1066.14 50V52.57Q1069.29 53.43 1073 55.79Q1076.71 58.14 1079.36 62.57Q1082 67 1082 74.14V75.57Q1082 83.86 1078.14 89.79Q1074.29 95.71 1067.5 98.86Q1060.71 102 1051.71 102ZM1186.57 102V85.43H1199.71V18.57H1186.57V2H1238Q1247.14 2 1253.93 5.07Q1260.71 8.14 1264.5 13.79Q1268.29 19.43 1268.29 27.29V28.71Q1268.29 35.57 1265.71 39.93Q1263.14 44.29 1259.64 46.64Q1256.14 49 1253 50V52.57Q1256.14 53.43 1259.86 55.79Q1263.57 58.14 1266.21 62.57Q1268.86 67 1268.86 74.14V75.57Q1268.86 83.86 1265 89.79Q1261.14 95.71 1254.36 98.86Q1247.57 102 1238.57 102ZM1279.43 102V85.43H1292.57V18.57H1279.43V2H1330.86Q1340 2 1346.79 5.07Q1353.57 8.14 1357.36 13.79Q1361.14 19.43 1361.14 27.29V28.71Q1361.14 35.57 1358.57 39.93Q1356 44.29 1352.5 46.64Q1349 49 1345.86 50V52.57Q1349 53.43 1352.71 55.79Q1356.43 58.14 1359.07 62.57Q1361.71 67 1361.71 74.14V75.57Q1361.71 83.86 1357.86 89.79Q1354 95.71 1347.21 98.86Q1340.43 102 1331.43 102ZM302.57 102 328.86 2H361.71L388 102H368.57L363.14 80H327.43L322 102ZM662.71 104Q651.14 104 642.29 99.86Q633.43 95.71 628.43 88Q623.43 80.29 623.43 69.43V65.43H642V69.43Q642 78.43 647.57 82.93Q653.14 87.43 662.71 87.43Q672.43 87.43 677.21 83.57Q682 79.71 682 73.71Q682 69.57 679.64 67Q677.29 64.43 672.79 62.79Q668.29 61.14 661.86 59.71L658.57 59Q648.29 56.71 640.93 53.21Q633.57 49.71 629.64 44Q625.71 38.29 625.71 29.14Q625.71 20 630.07 13.5Q634.43 7 642.36 3.5Q650.29 0 661 0Q671.71 0 680.07 3.64Q688.43 7.29 693.21 14.5Q698 21.71 698 32.57V36.86H679.43V32.57Q679.43 26.86 677.21 23.36Q675 19.86 670.86 18.21Q666.71 16.57 661 16.57Q652.43 16.57 648.36 19.79Q644.29 23 644.29 28.57Q644.29 32.29 646.21 34.86Q648.14 37.43 652 39.14Q655.86 40.86 661.86 42.14L665.14 42.86Q675.86 45.14 683.79 48.71Q691.71 52.29 696.14 58.14Q700.57 64 700.57 73.14Q700.57 82.29 695.93 89.21Q691.29 96.14 682.79 100.07Q674.29 104 662.71 104ZM39.29 104Q27.71 104 18.86 99.86Q10 95.71 5 88Q0 80.29 0 69.43V65.43H18.57V69.43Q18.57 78.43 24.14 82.93Q29.71 87.43 39.29 87.43Q49 87.43 53.79 83.57Q58.57 79.71 58.57 73.71Q58.57 69.57 56.21 67Q53.86 64.43 49.36 62.79Q44.86 61.14 38.43 59.71L35.14 59Q24.86 56.71 17.5 53.21Q10.14 49.71 6.21 44Q2.29 38.29 2.29 29.14Q2.29 20 6.64 13.5Q11 7 18.93 3.5Q26.86 0 37.57 0Q48.29 0 56.64 3.64Q65 7.29 69.79 14.5Q74.57 21.71 74.57 32.57V36.86H56V32.57Q56 26.86 53.79 23.36Q51.57 19.86 47.43 18.21Q43.29 16.57 37.57 16.57Q29 16.57 24.93 19.79Q20.86 23 20.86 28.57Q20.86 32.29 22.79 34.86Q24.71 37.43 28.57 39.14Q32.43 40.86 38.43 42.14L41.71 42.86Q52.43 45.14 60.36 48.71Q68.29 52.29 72.71 58.14Q77.14 64 77.14 73.14Q77.14 82.29 72.5 89.21Q67.86 96.14 59.36 100.07Q50.86 104 39.29 104ZM918.43 104Q906.86 104 898 99.86Q889.14 95.71 884.14 88Q879.14 80.29 879.14 69.43V65.43H897.71V69.43Q897.71 78.43 903.29 82.93Q908.86 87.43 918.43 87.43Q928.14 87.43 932.93 83.57Q937.71 79.71 937.71 73.71Q937.71 69.57 935.36 67Q933 64.43 928.5 62.79Q924 61.14 917.57 59.71L914.29 59Q904 56.71 896.64 53.21Q889.29 49.71 885.36 44Q881.43 38.29 881.43 29.14Q881.43 20 885.79 13.5Q890.14 7 898.07 3.5Q906 0 916.71 0Q927.43 0 935.79 3.64Q944.14 7.29 948.93 14.5Q953.71 21.71 953.71 32.57V36.86H935.14V32.57Q935.14 26.86 932.93 23.36Q930.71 19.86 926.57 18.21Q922.43 16.57 916.71 16.57Q908.14 16.57 904.07 19.79Q900 23 900 28.57Q900 32.29 901.93 34.86Q903.86 37.43 907.71 39.14Q911.57 40.86 917.57 42.14L920.86 42.86Q931.57 45.14 939.5 48.71Q947.43 52.29 951.86 58.14Q956.29 64 956.29 73.14Q956.29 82.29 951.64 89.21Q947 96.14 938.5 100.07Q930 104 918.43 104ZM578.14 104Q566.57 104 557.71 99.86Q548.86 95.71 543.86 88Q538.86 80.29 538.86 69.43V65.43H557.43V69.43Q557.43 78.43 563 82.93Q568.57 87.43 578.14 87.43Q587.86 87.43 592.64 83.57Q597.43 79.71 597.43 73.71Q597.43 69.57 595.07 67Q592.71 64.43 588.21 62.79Q583.71 61.14 577.29 59.71L574 59Q563.71 56.71 556.36 53.21Q549 49.71 545.07 44Q541.14 38.29 541.14 29.14Q541.14 20 545.5 13.5Q549.86 7 557.79 3.5Q565.71 0 576.43 0Q587.14 0 595.5 3.64Q603.86 7.29 608.64 14.5Q613.43 21.71 613.43 32.57V36.86H594.86V32.57Q594.86 26.86 592.64 23.36Q590.43 19.86 586.29 18.21Q582.14 16.57 576.43 16.57Q567.86 16.57 563.79 19.79Q559.71 23 559.71 28.57Q559.71 32.29 561.64 34.86Q563.57 37.43 567.43 39.14Q571.29 40.86 577.29 42.14L580.57 42.86Q591.29 45.14 599.21 48.71Q607.14 52.29 611.57 58.14Q616 64 616 73.14Q616 82.29 611.36 89.21Q606.71 96.14 598.21 100.07Q589.71 104 578.14 104ZM1450.57 102V2H1514.86V19.14H1469.43V43H1510.86V60.14H1469.43V84.86H1515.71V102ZM806.57 102V2H870.86V19.14H825.43V43H866.86V60.14H825.43V84.86H871.71V102ZM751.14 104Q738.86 104 730.07 99.5Q721.29 95 716.64 86.64Q712 78.29 712 66.86V2H730.86V67.43Q730.86 76.57 736.07 81.86Q741.29 87.14 751.14 87.14Q761 87.14 766.21 81.86Q771.43 76.57 771.43 67.43V2H790.29V66.86Q790.29 78.29 785.64 86.64Q781 95 772.21 99.5Q763.43 104 751.14 104ZM1134 104Q1121.71 104 1112.93 99.5Q1104.14 95 1099.5 86.64Q1094.86 78.29 1094.86 66.86V2H1113.71V67.43Q1113.71 76.57 1118.93 81.86Q1124.14 87.14 1134 87.14Q1143.86 87.14 1149.07 81.86Q1154.29 76.57 1154.29 67.43V2H1173.14V66.86Q1173.14 78.29 1168.5 86.64Q1163.86 95 1155.07 99.5Q1146.29 104 1134 104ZM221.71 104Q203.14 104 192.29 93.64Q181.43 83.29 181.43 64V40Q181.43 20.71 192.29 10.36Q203.14 0 221.71 0Q240.14 0 250.21 10.07Q260.29 20.14 260.29 37.71V38.57H241.71V37.14Q241.71 28.29 236.79 22.57Q231.86 16.86 221.71 16.86Q211.71 16.86 206 23Q200.29 29.14 200.29 39.71V64.29Q200.29 74.71 206 80.93Q211.71 87.14 221.71 87.14Q231.86 87.14 236.79 81.36Q241.71 75.57 241.71 66.86V64.29H260.29V66.29Q260.29 83.86 250.21 93.93Q240.14 104 221.71 104ZM128 87.14Q138.57 87.14 144.43 81Q150.29 74.86 150.29 64.57V39.43Q150.29 29.14 144.43 23Q138.57 16.86 128 16.86Q117.57 16.86 111.64 23Q105.71 29.14 105.71 39.43V64.57Q105.71 74.86 111.64 81Q117.57 87.14 128 87.14ZM1375.14 102V2H1394V84.86H1439.71V102ZM398 102V2H416.86V84.86H462.57V102ZM507.71 102V2H526.57V102ZM273.71 102V2H292.57V102ZM331.86 62.57H358.71L346.57 13.86H344ZM1031.71 84.86H1049.43Q1055.57 84.86 1059.36 81.86Q1063.14 78.86 1063.14 73.29V71.86Q1063.14 66.29 1059.43 63.29Q1055.71 60.29 1049.43 60.29H1031.71ZM1218.57 84.86H1236.29Q1242.43 84.86 1246.21 81.86Q1250 78.86 1250 73.29V71.86Q1250 66.29 1246.29 63.29Q1242.57 60.29 1236.29 60.29H1218.57ZM1311.43 84.86H1329.14Q1335.29 84.86 1339.07 81.86Q1342.86 78.86 1342.86 73.29V71.86Q1342.86 66.29 1339.14 63.29Q1335.43 60.29 1329.14 60.29H1311.43ZM1031.71 43.14H1049.14Q1055 43.14 1058.79 40.14Q1062.57 37.14 1062.57 31.86V30.43Q1062.57 25 1058.86 22.07Q1055.14 19.14 1049.14 19.14H1031.71ZM1218.57 43.14H1236Q1241.86 43.14 1245.64 40.14Q1249.43 37.14 1249.43 31.86V30.43Q1249.43 25 1245.71 22.07Q1242 19.14 1236 19.14H1218.57ZM1311.43 43.14H1328.86Q1334.71 43.14 1338.5 40.14Q1342.29 37.14 1342.29 31.86V30.43Q1342.29 25 1338.57 22.07Q1334.86 19.14 1328.86 19.14H1311.43Z", "sec_ring": "M1571.29 24C1571.29 36.15 1561.44 46 1549.29 46C1537.14 46 1527.29 36.15 1527.29 24C1527.29 11.85 1537.14 2 1549.29 2C1561.44 2 1571.29 11.85 1571.29 24ZM1561.29 24C1561.29 17.37 1555.91 12 1549.29 12C1542.66 12 1537.29 17.37 1537.29 24C1537.29 30.63 1542.66 36 1549.29 36C1555.91 36 1561.29 30.63 1561.29 24Z", "secw": 1571.2856793403625, "sech": 104.0};
/* SIB° component library — React 18, classic script, window.SIB. Data (ICONS, LOGO) is prepended by the build. */
var h = createElement;
var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useMemo = React.useMemo, Fragment = React.Fragment;
var cx = function () { return Array.prototype.filter.call(arguments, Boolean).join(' '); };
var _uid = 0;
function useUid(prefix) {
  var r = useRef(null);
  if (r.current === null) r.current = (prefix || 'sib') + '-' + (++_uid);
  return r.current;
}
function prefersReducedMotion() {
  return false; // motion plays for every visitor (owner's decision, Dec 2026)
}
function VisuallyHidden(p) { return h('span', { className: 'sib-vh' }, p.children); }

/* ---------- Brand ---------- */
function Icon(p) {
  var inner = ICONS[p.name];
  if (!inner) return null;
  var size = p.size || 24;
  var a11y = p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': 'true', focusable: 'false' };
  return h('svg', Object.assign({
    xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
    strokeWidth: p.strokeWidth || 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', className: cx('sib-icon', p.className),
    dangerouslySetInnerHTML: { __html: inner }
  }, a11y));
}
Icon.names = function () { return Object.keys(ICONS); };

function Logo(p) {
  var variant = p.variant || 'primary', tone = p.tone || 'colour', height = p.height || 32;
  var ring = tone === 'mono' ? 'currentColor' : tone === 'reversed-blue' ? 'var(--brand-acid)' : 'var(--brand-blue)';
  var spec = {
    primary: [LOGO.w, LOGO.h, [[LOGO.letters, 'currentColor'], [LOGO.ring, ring]]],
    small: [LOGO.sw, LOGO.sh, [[LOGO.small_letters, 'currentColor'], [LOGO.small_ring, ring]]],
    wordmark: [LOGO.w, LOGO.h, [[LOGO.letters, 'currentColor']]],
    symbol: [LOGO.syw, LOGO.syh, [[LOGO.sym_ring, ring], [LOGO.sym_node, 'currentColor']]],
    secondary: [LOGO.secw, LOGO.sech, [[LOGO.sec_text, 'currentColor'], [LOGO.sec_ring, ring]]]
  }[variant];
  var w = height * spec[0] / spec[1];
  var a11y = p.decorative ? { 'aria-hidden': 'true', focusable: 'false' } : { role: 'img', 'aria-label': p.title || 'SIB° — Social Issues Bubble' };
  return h('svg', Object.assign({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 ' + spec[0] + ' ' + spec[1], width: w, height: height, className: cx('sib-logo', 'sib-logo--' + variant, p.animated && 'is-animated', p.className) }, a11y),
    spec[2].map(function (d, i) { return h('path', { key: i, d: d[0], fill: d[1], className: i === 0 ? 'sib-logo__a' : 'sib-logo__b' }); }));
}

function PublicationLabel(p) {
  var names = { research: 'SIB Research', perspectives: 'SIB Perspectives', dialogues: 'SIB Dialogues', review: 'The SIB Review', podcast: 'The Bubble Podcast' };
  return h('span', { className: cx('sib-publabel', 'sib-publabel--' + p.pub, p.className) },
    h('span', { className: 'sib-publabel__dot', 'aria-hidden': 'true' }), p.children || names[p.pub]);
}

/* ---------- Actions ---------- */
function Button(p) {
  var variant = p.variant || 'primary', size = p.size || 'm';
  var rest = Object.assign({}, p); ['variant', 'size', 'icon', 'iconEnd', 'href', 'loading', 'className', 'children', 'type'].forEach(function (k) { delete rest[k]; });
  var cls = cx('sib-btn', 'sib-btn--' + variant, 'sib-btn--' + size, p.loading && 'is-loading', p.className);
  var content = [
    p.icon && h(Icon, { key: 'i', name: p.icon, size: 20 }),
    h('span', { key: 'l', className: 'sib-btn__label' }, p.children),
    p.iconEnd && h(Icon, { key: 'e', name: p.iconEnd, size: 20, className: 'sib-btn__end' }),
    p.loading && h('span', { key: 's', className: 'sib-spinner', 'aria-hidden': 'true' })
  ];
  if (p.href && !p.disabled) return h('a', Object.assign({ href: p.href, className: cls }, rest), content);
  return h('button', Object.assign({ type: p.type || 'button', className: cls, 'aria-busy': p.loading || undefined }, rest, { disabled: p.disabled || p.loading }), content);
}

function IconButton(p) {
  var rest = Object.assign({}, p); ['icon', 'label', 'variant', 'className', 'size'].forEach(function (k) { delete rest[k]; });
  return h('button', Object.assign({ type: 'button', className: cx('sib-iconbtn', 'sib-iconbtn--' + (p.variant || 'outline'), p.className), 'aria-label': p.label }, rest),
    h(Icon, { name: p.icon, size: p.size || 20 }));
}

function TextLink(p) {
  var ext = p.external;
  return h('a', { href: p.href || '#', className: cx('sib-link', p.className), target: ext ? '_blank' : undefined, rel: ext ? 'noopener noreferrer' : undefined, 'data-cursor': ext ? 'external' : undefined },
    p.children, ext && h(Icon, { name: 'external-link', size: 16, className: 'sib-link__ext' }), ext && h(VisuallyHidden, null, ' (opens in a new tab)'));
}

function Tag(p) {
  var tone = p.tone || 'neutral';
  var inner = [tone === 'new' && h('span', { key: 'd', className: 'sib-tag__dot', 'aria-hidden': 'true' }), h('span', { key: 't' }, p.children)];
  if (p.href) return h('a', { href: p.href, className: cx('sib-tag', 'sib-tag--' + tone, 'is-link', p.className) }, inner);
  return h('span', { className: cx('sib-tag', 'sib-tag--' + tone, p.className) }, inner);
}

function TopicFilter(p) {
  var multiple = !!p.multiple;
  var _s = useState(p.defaultValue || (multiple ? [] : null)); var own = _s[0], setOwn = _s[1];
  var value = p.value !== undefined ? p.value : own;
  function isOn(id) { return multiple ? value.indexOf(id) > -1 : value === id; }
  function toggle(id) {
    var next = multiple ? (isOn(id) ? value.filter(function (v) { return v !== id; }) : value.concat([id])) : (value === id ? null : id);
    if (p.value === undefined) setOwn(next);
    if (p.onChange) p.onChange(next);
  }
  var none = multiple ? value.length === 0 : value === null;
  return h('div', { className: cx('sib-filter', p.className), role: 'group', 'aria-label': p.label || 'Filter by topic' },
    p.allLabel !== false && h('button', { type: 'button', className: 'sib-chip', 'aria-pressed': none, onClick: function () { var n = multiple ? [] : null; if (p.value === undefined) setOwn(n); if (p.onChange) p.onChange(n); } }, p.allLabel || 'All topics'),
    p.topics.map(function (t) {
      return h('button', { key: t.id, type: 'button', className: 'sib-chip', 'aria-pressed': isOn(t.id), onClick: function () { toggle(t.id); } },
        t.icon && h(Icon, { name: t.icon, size: 18 }), t.label, t.count != null && h('span', { className: 'sib-chip__count' }, t.count));
    }));
}

function Dropdown(p) {
  var id = useUid('dd');
  var _o = useState(false), open = _o[0], setOpen = _o[1];
  var _v = useState(p.defaultValue || (p.items[0] && p.items[0].id)), own = _v[0], setOwn = _v[1];
  var value = p.value !== undefined ? p.value : own;
  var btn = useRef(null), list = useRef(null);
  useEffect(function () {
    if (!open) return;
    var items = list.current.querySelectorAll('[role=menuitemradio]');
    var idx = Math.max(0, p.items.findIndex(function (i) { return i.id === value; }));
    if (items[idx]) items[idx].focus();
    function away(e) { if (!list.current.contains(e.target) && !btn.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', away);
    return function () { document.removeEventListener('mousedown', away); };
  }, [open]);
  function choose(it) { if (p.value === undefined) setOwn(it.id); if (p.onChange) p.onChange(it.id); setOpen(false); btn.current.focus(); }
  function onKey(e) {
    var items = Array.prototype.slice.call(list.current.querySelectorAll('[role=menuitemradio]'));
    var i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false); if (e.key === 'Escape') btn.current.focus(); }
  }
  var cur = p.items.find(function (i) { return i.id === value; });
  return h('div', { className: cx('sib-dropdown', p.className) },
    h('button', { ref: btn, type: 'button', className: 'sib-dropdown__btn', 'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': id, onClick: function () { setOpen(!open); },
      onKeyDown: function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } } },
      h('span', { className: 'sib-dropdown__label' }, p.label), h('span', null, cur ? cur.label : ''), h(Icon, { name: 'sort', size: 18 })),
    open && h('ul', { ref: list, id: id, role: 'menu', className: 'sib-dropdown__menu', 'aria-label': p.label, onKeyDown: onKey },
      p.items.map(function (it) {
        return h('li', { key: it.id, role: 'none' }, h('button', { type: 'button', role: 'menuitemradio', 'aria-checked': it.id === value, tabIndex: -1, onClick: function () { choose(it); } }, it.label));
      })));
}

/* ---------- Editorial structure ---------- */
function SectionHeader(p) {
  var H = 'h' + (p.level || 2);
  return h('div', { className: cx('sib-sechead', p.tone && 'sib-sechead--' + p.tone, p.className) },
    h('div', { className: 'sib-sechead__main' },
      p.number && h('span', { className: 'sib-sechead__num', 'aria-hidden': 'true' }, p.number),
      h(H, { className: 'sib-sechead__title', id: p.id }, p.title, p.emphasis && ' ', p.emphasis && h('em', null, p.emphasis))),
    p.action && h('a', { className: 'sib-sechead__action', href: p.action.href }, p.action.label, ' ', h(Icon, { name: 'arrow-right', size: 16 })));
}

function Ticker(p) {
  var _p = useState(false), paused = _p[0], setPaused = _p[1];
  var items = p.items || [];
  return h('section', { className: cx('sib-ticker', 'sib-ticker--' + (p.tone || 'ink'), paused && 'is-paused', p.className), 'aria-label': p.label || 'Latest from SIB°' },
    h('div', { className: 'sib-ticker__viewport' },
      h('div', { className: 'sib-ticker__track' },
        h('ul', { className: 'sib-ticker__list' }, items.map(function (it, i) { return h('li', { key: i }, it.isNew && h('span', { className: 'sib-ticker__new' }, 'New'), it.href ? h('a', { href: it.href }, it.label) : it.label); })),
        h('ul', { className: 'sib-ticker__list', 'aria-hidden': 'true' }, items.map(function (it, i) { return h('li', { key: i }, it.isNew && h('span', { className: 'sib-ticker__new' }, 'New'), it.label); })))),
    h('button', { type: 'button', className: 'sib-ticker__toggle', 'aria-pressed': paused, onClick: function () { setPaused(!paused); }, 'aria-label': paused ? 'Resume ticker' : 'Pause ticker' },
      h(Icon, { name: paused ? 'play' : 'pause', size: 20 })));
}

function IssueBubble(p) {
  var state = p.state || 'idle';
  return h('button', { type: 'button', className: cx('sib-bubble', 'sib-bubble--' + state, p.tone && 'tone-' + p.tone, p.className), style: { width: p.size || 112, height: p.size || 112 }, 'aria-pressed': state === 'selected', onClick: p.onSelect, 'data-cursor': 'explore' },
    p.icon && h(Icon, { name: p.icon, size: 22 }), h('span', { className: 'sib-bubble__label' }, p.label), p.count != null && h('span', { className: 'sib-bubble__count' }, p.count + ' reads'));
}

function IssueMap(p) {
  var issues = p.issues, links = p.links || [];
  var _s = useState(p.defaultSelected || null), own = _s[0], setOwn = _s[1];
  var selected = p.selected !== undefined ? p.selected : own;
  var _h = useState(null), hover = _h[0], setHover = _h[1];
  var refs = useRef([]);
  var byId = useMemo(function () { var m = {}; issues.forEach(function (i) { m[i.id] = i; }); return m; }, [issues]);
  var focusId = hover || selected;
  var near = {};
  links.forEach(function (l) { if (l[0] === focusId) near[l[1]] = 1; if (l[1] === focusId) near[l[0]] = 1; });
  function select(id) { var n = id === selected ? null : id; if (p.selected === undefined) setOwn(n); if (p.onSelect) p.onSelect(n); }
  function onKey(e, i) {
    var n = issues.length, k = e.key, t = null;
    if (k === 'ArrowRight' || k === 'ArrowDown') t = (i + 1) % n;
    if (k === 'ArrowLeft' || k === 'ArrowUp') t = (i - 1 + n) % n;
    if (k === 'Home') t = 0; if (k === 'End') t = n - 1;
    if (k === 'Escape' && selected) { e.preventDefault(); select(selected); return; }
    if (t !== null) { e.preventDefault(); refs.current[t].focus(); }
  }
  var sel = selected && byId[selected];
  return h('div', { className: cx('sib-map', selected && 'has-selection', p.className), role: 'group', 'aria-label': p.label || 'Issue map. Use arrow keys to move between issues, Enter to select.' },
    h('svg', { className: 'sib-map__lines', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
      sel && h('circle', { className: 'sib-map__halo', cx: sel.x, cy: sel.y, r: sel.r * 1.3, vectorEffect: 'non-scaling-stroke' }),
      links.map(function (l, i) {
        var A = byId[l[0]], B = byId[l[1]]; if (!A || !B) return null;
        var on = focusId && (l[0] === focusId || l[1] === focusId);
        return h('line', { key: i, x1: A.x, y1: A.y, x2: B.x, y2: B.y, className: cx('sib-map__link', on && 'is-on', focusId && !on && 'is-dim'), vectorEffect: 'non-scaling-stroke' });
      })),
    issues.map(function (is, i) {
      var st = is.id === selected ? 'selected' : near[is.id] ? 'connected' : (focusId ? 'dim' : 'idle');
      return h('button', { key: is.id, ref: function (el) { refs.current[i] = el; }, type: 'button', className: cx('sib-map__node', 'is-' + st, is.r < 9 && 'is-small', is.tone && 'tone-' + is.tone),
        style: { left: is.x + '%', top: is.y + '%', width: is.r * 2 + '%', height: is.r * 2 + '%' }, 'aria-pressed': is.id === selected, 'data-cursor': 'explore',
        onClick: function () { select(is.id); }, onKeyDown: function (e) { onKey(e, i); }, onMouseEnter: function () { setHover(is.id); }, onMouseLeave: function () { setHover(null); },
        onFocus: function () { setHover(is.id); }, onBlur: function () { setHover(null); } },
        h('span', { className: 'sib-map__label' }, is.label), is.count != null && st === 'selected' && h('span', { className: 'sib-map__count' }, is.count + (is.count === 1 ? ' read' : ' reads')),
        st === 'connected' && h(VisuallyHidden, null, ', linked to the selected issue'));
    }),
    h('p', { className: 'sib-vh', 'aria-live': 'polite' }, sel ? sel.label + ' selected. ' + Object.keys(near).length + ' linked issues highlighted.' : ''));
}

/* ---------- Navigation ---------- */
function SiteHeader(p) {
  var _o = useState(false), open = _o[0], setOpen = _o[1];
  var menuId = useUid('menu');
  // Close the menu whenever the page changes (back/forward, programmatic navigation).
  useEffect(function () { setOpen(false); }, [p.routeKey]);
  return h(Fragment, null,
    h('a', { className: 'sib-skip', href: p.skipHref || '#main' }, 'Skip to content'),
    h('header', { className: cx('sib-header', p.sticky !== false && 'is-sticky', p.className) },
      h('div', { className: 'sib-header__inner' },
        h('a', { href: p.homeHref || '#/', className: 'sib-header__logo', 'aria-label': 'SIB° — Social Issues Bubble, home' }, h(Logo, { height: 30, decorative: true })),
        h('nav', { className: 'sib-header__nav', 'aria-label': 'Primary' },
          h('ul', null, (p.nav || []).map(function (n) { return h('li', { key: n.href }, h('a', { href: n.href, className: 'sib-header__link', 'aria-current': n.current ? 'page' : undefined }, n.label)); }))),
        h('div', { className: 'sib-header__actions' },
          p.onSearch && h(IconButton, { icon: 'search', label: 'Search', onClick: p.onSearch }),
          p.onToggleTheme && h(IconButton, { icon: 'theme', label: p.dark ? 'Switch to light theme' : 'Switch to dark theme', onClick: p.onToggleTheme, className: 'sib-header__theme' }),
          p.joinHref && h('a', { href: p.joinHref, className: 'sib-header__join' }, h('span', { className: 'sib-header__joindot', 'aria-hidden': 'true' }), 'Join us'),
          p.subscribeHref && h(Button, { href: p.subscribeHref, size: 's', className: 'sib-header__subscribe' }, 'Subscribe'),
          h('button', { type: 'button', className: 'sib-header__menu', 'aria-expanded': open, 'aria-controls': menuId, onClick: function () { setOpen(true); } }, h(Icon, { name: 'menu', size: 20 }), h('span', null, 'Menu'))))),
    h(MobileMenu, { id: menuId, open: open, onClose: function () { setOpen(false); }, primary: p.nav || [], secondary: p.secondary || [], groups: p.menuGroups, featured: p.featured, topics: p.menuTopics, tagline: p.tagline, onSearch: p.onSearch, homeHref: p.homeHref, subscribeHref: p.subscribeHref, joinHref: p.joinHref }));
}

function useDialog(open, onClose) {
  var ref = useRef(null);
  useEffect(function () {
    var d = ref.current; if (!d) return;
    if (open && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    if (!open && d.open) { d.close ? d.close() : d.removeAttribute('open'); }
  }, [open]);
  useEffect(function () {
    var d = ref.current; if (!d) return;
    function c(e) { e.preventDefault(); onClose && onClose(); }
    d.addEventListener('cancel', c);
    return function () { d.removeEventListener('cancel', c); };
  }, [onClose]);
  return ref;
}

// The full-screen menu: primary sections as an editorial index, plus a featured item, quick routes into
// topics, secondary columns and the newsletter. Escape closes it (native <dialog>), focus stays inside it,
// and any link inside closes it.
function MobileMenu(p) {
  var ref = useDialog(p.open, p.onClose);
  var g = p.groups || (p.secondary && p.secondary.length ? [{ title: 'More', links: p.secondary }] : []);
  return h('dialog', { ref: ref, id: p.id, className: 'sib-menu sib-mega', 'aria-label': 'Site menu', onClick: function (e) { if (e.target === ref.current) p.onClose(); if (e.target.closest && e.target.closest('a')) p.onClose(); } },
    h('div', { className: 'sib-mega__panel' },
      h('div', { className: 'sib-mega__top' },
        h('a', { href: p.homeHref || '#/', className: 'sib-mega__logo', 'aria-label': 'SIB° home' }, h(Logo, { height: 28, decorative: true })),
        h('div', { className: 'sib-mega__tools' },
          p.onSearch && h('button', { type: 'button', className: 'sib-mega__search', onClick: function () { p.onClose(); p.onSearch(); } }, h(Icon, { name: 'search', size: 18 }), h('span', null, 'Search')),
          h('button', { type: 'button', className: 'sib-mega__close', onClick: p.onClose, autoFocus: true }, h(Icon, { name: 'close', size: 16 }), h('span', null, 'Close')))),
      h('p', { className: 'sib-mega__kicker' }, '00 / Explore the bubble'),
      h('div', { className: 'sib-mega__grid' },
        h('nav', { 'aria-label': 'Primary', className: 'sib-mega__nav' }, h('ol', { className: 'sib-mega__primary' }, p.primary.map(function (n, i) {
          return h('li', { key: n.href, style: { '--i': i } }, h('a', { href: n.href, 'aria-current': n.current ? 'page' : undefined },
            h('span', { className: 'sib-mega__num', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
            h('span', { className: 'sib-mega__label' }, n.label),
            n.note && h('span', { className: 'sib-mega__note' }, n.note),
            h(Icon, { name: 'arrow-up-right', size: 26, className: 'sib-mega__arrow' })));
        }))),
        h('div', { className: 'sib-mega__side' },
          p.joinHref && h('a', { href: p.joinHref, className: 'sib-mega__joinbig', style: { '--i': 1 } }, h('span', { className: 'sib-mega__fkicker' }, 'Join us · open all year'), h('span', { className: 'sib-mega__jtitle' }, 'Be a SIB° member'), h('span', { className: 'sib-mega__fcta' }, 'Sign up to volunteer ', h(Icon, { name: 'arrow-right', size: 16 }))),
          p.featured && h('a', { href: p.featured.href, className: 'sib-mega__feature', style: { '--i': 2 } },
            h('span', { className: 'sib-mega__fkicker' }, p.featured.kicker),
            h('span', { className: 'sib-mega__ftitle' }, p.featured.title),
            p.featured.meta && h('span', { className: 'sib-mega__fmeta' }, p.featured.meta),
            h('span', { className: 'sib-mega__fcta' }, p.featured.label, ' ', h(Icon, { name: 'arrow-up-right', size: 16 }))),
          p.topics && p.topics.length > 0 && h('div', { className: 'sib-mega__topics', style: { '--i': 3 } }, h('p', { className: 'sib-mega__h' }, 'Jump to an issue'),
            h('ul', null, p.topics.map(function (t) { return h('li', { key: t.href }, h('a', { href: t.href }, t.label, t.count ? h('span', { className: 'sib-mega__count' }, t.count) : null)); }))),
          g.length > 0 && h('div', { className: 'sib-mega__cols', style: { '--i': 4 } }, g.map(function (col) {
            return h('nav', { key: col.title, 'aria-label': col.title }, h('p', { className: 'sib-mega__h' }, col.title), h('ul', null, col.links.map(function (l) { return h('li', { key: l.href + l.label }, h('a', { href: l.href }, l.label)); })));
          })))),
      h('div', { className: 'sib-mega__foot' },
        h('div', null, h('p', { className: 'sib-mega__tag' }, p.tagline || 'Stay curious. Stay informed.'), h('p', { className: 'sib-mega__small' }, 'Social Issues Bubble / Independent perspectives')),
        h('div', { className: 'sib-mega__ctas' },
          p.joinHref && h('a', { href: p.joinHref, className: 'sib-mega__join' }, 'Join us · be a SIB° member ', h(Icon, { name: 'arrow-right', size: 16 })),
          p.subscribeHref && h('a', { href: p.subscribeHref, className: 'sib-mega__sub' }, 'Subscribe ', h(Icon, { name: 'arrow-up-right', size: 16 }))))));
}

function Breadcrumbs(p) {
  return h('nav', { className: 'sib-crumbs', 'aria-label': 'Breadcrumb' }, h('ol', null, p.items.map(function (it, i) {
    var last = i === p.items.length - 1;
    return h('li', { key: i }, last ? h('span', { 'aria-current': 'page' }, it.label) : h('a', { href: it.href }, it.label));
  })));
}

function Pagination(p) {
  var page = p.page, pages = p.pages;
  var go = function (n) { return function (e) { e.preventDefault(); if (n >= 1 && n <= pages && p.onChange) p.onChange(n); }; };
  var nums = [];
  for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…'); }
  return h('nav', { className: 'sib-pagination', 'aria-label': 'Pagination' },
    h('a', { href: '#', className: 'sib-pagination__step', onClick: go(page - 1), 'aria-disabled': page === 1 || undefined }, h(Icon, { name: 'arrow-left', size: 18 }), h('span', null, 'Previous')),
    h('ol', null, nums.map(function (n, i) {
      return h('li', { key: i }, n === '…' ? h('span', { className: 'sib-pagination__gap', 'aria-hidden': 'true' }, '…') : h('a', { href: '#', onClick: go(n), 'aria-current': n === page ? 'page' : undefined, 'aria-label': 'Page ' + n }, n));
    })),
    h('a', { href: '#', className: 'sib-pagination__step', onClick: go(page + 1), 'aria-disabled': page === pages || undefined }, h('span', null, 'Next'), h(Icon, { name: 'arrow-right', size: 18 })));
}

function Tabs(p) {
  var base = useUid('tabs');
  var _s = useState(p.defaultValue || p.tabs[0].id), own = _s[0], setOwn = _s[1];
  var value = p.value !== undefined ? p.value : own;
  var refs = useRef({});
  function set(id) { if (p.value === undefined) setOwn(id); if (p.onChange) p.onChange(id); }
  function onKey(e, i) {
    var n = p.tabs.length, t = null;
    if (e.key === 'ArrowRight') t = (i + 1) % n; if (e.key === 'ArrowLeft') t = (i - 1 + n) % n; if (e.key === 'Home') t = 0; if (e.key === 'End') t = n - 1;
    if (t !== null) { e.preventDefault(); var id = p.tabs[t].id; set(id); refs.current[id].focus(); }
  }
  return h('div', { className: cx('sib-tabs', p.className) },
    h('div', { role: 'tablist', 'aria-label': p.label, className: 'sib-tabs__list' }, p.tabs.map(function (t, i) {
      var on = t.id === value;
      return h('button', { key: t.id, ref: function (el) { refs.current[t.id] = el; }, role: 'tab', type: 'button', id: base + '-t-' + t.id, 'aria-selected': on, 'aria-controls': base + '-p-' + t.id, tabIndex: on ? 0 : -1, onClick: function () { set(t.id); }, onKeyDown: function (e) { onKey(e, i); }, className: 'sib-tabs__tab' }, t.label);
    })),
    p.tabs.map(function (t) {
      return h('div', { key: t.id, role: 'tabpanel', id: base + '-p-' + t.id, 'aria-labelledby': base + '-t-' + t.id, hidden: t.id !== value, tabIndex: 0, className: 'sib-tabs__panel' }, t.content);
    }));
}

function Accordion(p) {
  var base = useUid('acc');
  var _s = useState(p.defaultOpen || []), open = _s[0], setOpen = _s[1];
  return h('div', { className: cx('sib-accordion', p.className) }, p.items.map(function (it) {
    var on = open.indexOf(it.id) > -1;
    var H = 'h' + (p.level || 3);
    return h('div', { key: it.id, className: cx('sib-accordion__item', on && 'is-open') },
      h(H, { className: 'sib-accordion__heading' }, h('button', { type: 'button', 'aria-expanded': on, 'aria-controls': base + it.id, id: base + it.id + '-b', onClick: function () { setOpen(on ? open.filter(function (x) { return x !== it.id; }) : open.concat([it.id])); } },
        h('span', null, it.title), h('span', { className: 'sib-accordion__mark', 'aria-hidden': 'true' }))),
      h('div', { id: base + it.id, role: 'region', 'aria-labelledby': base + it.id + '-b', hidden: !on, className: 'sib-accordion__panel' }, it.content));
  }));
}

function Modal(p) {
  var ref = useDialog(p.open, p.onClose);
  var tid = useUid('modal');
  return h('dialog', { ref: ref, className: cx('sib-modal', p.size && 'sib-modal--' + p.size, p.className), 'aria-labelledby': tid, onClick: function (e) { if (e.target === ref.current) p.onClose(); } },
    h('div', { className: 'sib-modal__panel' },
      h('div', { className: 'sib-modal__head' }, h('h2', { id: tid, className: 'sib-modal__title' }, p.title), h(IconButton, { icon: 'close', label: 'Close', onClick: p.onClose })),
      h('div', { className: 'sib-modal__body' }, p.children),
      p.footer && h('div', { className: 'sib-modal__foot' }, p.footer)));
}

/* ---------- Forms ---------- */
function Field(p) {
  var id = p.id || p._id;
  return h('div', { className: cx('sib-field', p.error && 'has-error', p.disabled && 'is-disabled', p.className) },
    h('label', { htmlFor: id, className: 'sib-field__label' }, p.label, p.optional && h('span', { className: 'sib-field__opt' }, ' (optional)')),
    p.hint && h('p', { id: id + '-hint', className: 'sib-field__hint' }, p.hint),
    p.children,
    p.error && h('p', { id: id + '-err', className: 'sib-field__error' }, h(Icon, { name: 'close', size: 16 }), h('span', null, h(VisuallyHidden, null, 'Error: '), p.error)));
}
function describedBy(id, p) { return [p.hint && id + '-hint', p.error && id + '-err'].filter(Boolean).join(' ') || undefined; }

function TextField(p) {
  var auto = useUid('f'); var id = p.id || auto;
  var rest = Object.assign({}, p); ['label', 'hint', 'error', 'optional', 'className', 'id', 'multiline'].forEach(function (k) { delete rest[k]; });
  var tag = p.multiline ? 'textarea' : 'input';
  return h(Field, { _id: id, label: p.label, hint: p.hint, error: p.error, optional: p.optional, disabled: p.disabled, className: p.className },
    h(tag, Object.assign({ id: id, className: 'sib-input', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': describedBy(id, p), type: p.multiline ? undefined : (p.type || 'text') }, rest)));
}

function SearchField(p) {
  var id = useUid('search');
  var _v = useState(p.defaultValue || ''), v = _v[0], setV = _v[1];
  return h('form', { role: 'search', className: cx('sib-search', p.size && 'sib-search--' + p.size, p.className), onSubmit: function (e) { e.preventDefault(); if (p.onSubmit) p.onSubmit(v); } },
    h('label', { htmlFor: id, className: 'sib-vh' }, p.label || 'Search SIB°'),
    h(Icon, { name: 'search', size: 20, className: 'sib-search__icon' }),
    h('input', { id: id, type: 'search', className: 'sib-search__input', placeholder: p.placeholder || 'Search issues, people, publications', value: v, onChange: function (e) { setV(e.target.value); if (p.onChange) p.onChange(e.target.value); }, autoFocus: p.autoFocus }),
    h('button', { type: 'submit', className: 'sib-search__submit' }, 'Search'));
}

function Select(p) {
  var auto = useUid('sel'); var id = p.id || auto;
  var rest = Object.assign({}, p); ['label', 'hint', 'error', 'options', 'className', 'id'].forEach(function (k) { delete rest[k]; });
  return h(Field, { _id: id, label: p.label, hint: p.hint, error: p.error, disabled: p.disabled, className: p.className },
    h('div', { className: 'sib-select' }, h('select', Object.assign({ id: id, className: 'sib-input', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': describedBy(id, p) }, rest),
      p.options.map(function (o) { return h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label); }))));
}

function Checkbox(p) {
  var auto = useUid('cb'); var id = p.id || auto;
  var rest = Object.assign({}, p); ['label', 'hint', 'error', 'className', 'id'].forEach(function (k) { delete rest[k]; });
  return h('div', { className: cx('sib-check', p.error && 'has-error', p.disabled && 'is-disabled', p.className) },
    h('input', Object.assign({ id: id, type: 'checkbox', className: 'sib-check__box', 'aria-invalid': p.error ? true : undefined, 'aria-describedby': describedBy(id, p) }, rest)),
    h('div', { className: 'sib-check__text' },
      h('label', { htmlFor: id }, p.label),
      p.hint && h('p', { id: id + '-hint', className: 'sib-field__hint' }, p.hint),
      p.error && h('p', { id: id + '-err', className: 'sib-field__error' }, h(Icon, { name: 'close', size: 16 }), h('span', null, p.error))));
}

function Notice(p) {
  var tone = p.tone || 'info';
  var icon = { info: 'footnote', success: 'bookmark', warning: 'clock', error: 'close' }[tone];
  var word = { info: 'Note', success: 'Done', warning: 'Heads up', error: 'Error' }[tone];
  return h('div', { className: cx('sib-notice', 'sib-notice--' + tone, p.className), role: p.live ? (tone === 'error' ? 'alert' : 'status') : undefined },
    h(Icon, { name: icon, size: 20 }),
    h('div', null, h('p', { className: 'sib-notice__title' }, h('span', { className: 'sib-notice__word' }, (p.word || word) + ' · '), p.title), p.children && h('div', { className: 'sib-notice__body' }, p.children)));
}

function NewsletterForm(p) {
  var _s = useState('idle'), state = _s[0], setState = _s[1];
  var _e = useState(''), email = _e[0], setEmail = _e[1];
  var _c = useState(false), consent = _c[0], setConsent = _c[1];
  var _r = useState({}), err = _r[0], setErr = _r[1];
  function submit(e) {
    e.preventDefault();
    var er = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Enter an email address like name@example.com';
    if (!consent) er.consent = 'Tick the box so we can send you the newsletter';
    setErr(er);
    if (Object.keys(er).length) { setState('error'); return; }
    window.open('https://socialissuesbubble.substack.com/subscribe?email=' + encodeURIComponent(email), '_blank', 'noopener');
    setState('success'); if (p.onSubmit) p.onSubmit(email);
  }
  if (state === 'success') return h(Notice, { tone: 'success', live: true, title: 'You’re in the bubble.', className: p.className }, h('p', null, 'Finish subscribing in the Substack tab that just opened, then check ' + email + ' to confirm.'));
  return h('form', { className: cx('sib-newsletter', p.tone && 'sib-newsletter--' + p.tone, p.className), onSubmit: submit, noValidate: true },
    p.title !== false && h('p', { className: 'sib-newsletter__title' }, p.title || 'The SIB° Briefing'),
    p.description !== false && h('p', { className: 'sib-newsletter__desc' }, p.description || 'New essays, articles and curations from SIB°, delivered by Substack.'),
    state === 'error' && h(Notice, { tone: 'error', live: true, title: 'Check the highlighted fields.' }),
    h('div', { className: 'sib-newsletter__row' },
      h(TextField, { label: 'Email address', type: 'email', autoComplete: 'email', value: email, onChange: function (e) { setEmail(e.target.value); }, error: err.email }),
      h(Button, { type: 'submit', loading: state === 'loading', iconEnd: 'arrow-right' }, 'Subscribe')),
    h(Checkbox, { label: 'Send me new SIB° posts by email. Unsubscribe any time.', checked: consent, onChange: function (e) { setConsent(e.target.checked); }, error: err.consent }));
}

/* ---------- Media placeholders ---------- */
function ImagePlaceholder(p) {
  var shape = p.shape || 'rect', tone = p.tone || 'lilac';
  var style = { aspectRatio: shape === 'circle' ? '1 / 1' : (p.ratio || '4 / 5') };
  if (p.src) {
    return h('div', { className: cx('sib-img', 'has-src', 'sib-img--' + shape, 'sib-img--' + tone, p.className), style: style, 'data-cursor': p.alt ? 'view' : undefined },
      h('img', { src: p.src, srcSet: p.srcSet, sizes: p.sizes, alt: p.alt || '', loading: p.eager ? 'eager' : 'lazy', decoding: 'async', style: { objectPosition: p.focus || '50% 50%' } }),
      p.sample && h('span', { className: 'sib-img__badge' }, 'Sample image'));
  }
  return h('div', { className: cx('sib-img', 'sib-img--' + shape, 'sib-img--' + tone, p.className), style: style, role: p.alt ? 'img' : undefined, 'aria-label': p.alt || undefined, 'aria-hidden': p.alt ? undefined : 'true', 'data-cursor': p.alt ? 'view' : undefined },
    p.children, h('span', { className: 'sib-img__label' }, p.label || '[Editorial photograph]'));
}

function ImageFigure(p) {
  return h('figure', { className: cx('sib-figure', p.wide && 'is-wide', p.className) },
    h(ImagePlaceholder, { ratio: p.ratio || '3 / 2', tone: p.tone, shape: p.shape, alt: p.alt || 'Illustrative placeholder image', label: p.label, src: p.src, srcSet: p.srcSet, sizes: p.sizes, focus: p.focus, eager: p.eager, sample: p.sample }),
    (p.caption || p.credit) && h('figcaption', null, p.caption, p.credit && h('span', { className: 'sib-figure__credit' }, p.credit)));
}

function Gallery(p) {
  var _o = useState(-1), open = _o[0], setOpen = _o[1];
  var imgs = p.images;
  return h('div', { className: cx('sib-gallery', p.className) },
    h('ul', { className: 'sib-gallery__grid' }, imgs.map(function (im, i) {
      return h('li', { key: i }, h('button', { type: 'button', className: 'sib-gallery__thumb', onClick: function () { setOpen(i); }, 'aria-label': 'Open image ' + (i + 1) + ' of ' + imgs.length + ': ' + im.alt, 'data-cursor': 'view' },
        h(ImagePlaceholder, { ratio: im.ratio || '1 / 1', tone: im.tone, label: im.label || '[Image ' + (i + 1) + ']' })));
    })),
    h(Modal, { open: open > -1, onClose: function () { setOpen(-1); }, title: open > -1 ? 'Image ' + (open + 1) + ' of ' + imgs.length : '', size: 'wide',
      footer: h('div', { className: 'sib-gallery__nav' }, h(Button, { variant: 'secondary', icon: 'arrow-left', onClick: function () { setOpen((open - 1 + imgs.length) % imgs.length); } }, 'Previous'), h(Button, { variant: 'secondary', iconEnd: 'arrow-right', onClick: function () { setOpen((open + 1) % imgs.length); } }, 'Next')) },
      open > -1 && h(ImageFigure, { ratio: '3 / 2', tone: imgs[open].tone, alt: imgs[open].alt, caption: imgs[open].caption, credit: imgs[open].credit })));
}

function VideoEmbed(p) {
  var _l = useState(false), loaded = _l[0], setLoaded = _l[1];
  return h('figure', { className: cx('sib-video', p.className) },
    h('div', { className: 'sib-video__frame' }, loaded
      ? h('div', { className: 'sib-video__loaded', role: 'status' }, h(Icon, { name: 'play', size: 32 }), h('p', null, 'The ' + (p.provider || 'video') + ' player would load here. Nothing from a third party is requested until the reader asks for it.'))
      : h('button', { type: 'button', className: 'sib-video__facade', onClick: function () { setLoaded(true); }, 'data-cursor': 'view' },
        h('span', { className: 'sib-video__play', 'aria-hidden': 'true' }, h(Icon, { name: 'play', size: 40 })),
        h('span', { className: 'sib-video__title' }, 'Play video: ', p.title), h('span', { className: 'sib-video__meta' }, (p.duration ? p.duration + ' · ' : '') + 'Loads from ' + (p.provider || 'an external site')))),
    p.caption && h('figcaption', null, p.caption));
}

/* ---------- Cards ---------- */
var SANS_KINDS = { research: 1, podcast: 1, event: 1 };
function ArticleCard(p) {
  var kind = p.kind || 'article', size = p.size || 'm';
  var H = 'h' + (p.level || 3);
  var cursor = kind === 'podcast' ? 'listen' : 'read';
  return h('article', { className: cx('sib-card', 'sib-card--' + size, 'sib-card--' + kind, p.image && p.image.position === 'side' && 'is-side', p.className), 'data-cursor': cursor },
    p.image && p.image.shape !== 'none' && h(ImagePlaceholder, Object.assign({ className: 'sib-card__img' }, p.image)),
    h('div', { className: 'sib-card__body' },
      h('p', { className: 'sib-card__kicker' }, p.publication ? h(PublicationLabel, { pub: p.publication }, p.kicker) : p.kicker, p.sample && h(Tag, { className: 'sib-card__sample' }, 'Sample')),
      h(H, { className: cx('sib-card__title', SANS_KINDS[kind] ? 'is-sans' : 'is-serif') }, h('a', { href: p.href || '#', className: 'sib-card__link' }, p.title)),
      p.standfirst && h('p', { className: 'sib-card__standfirst' }, p.standfirst),
      p.meta && h('p', { className: 'sib-card__meta' }, p.meta)));
}

function ResearchCard(p) {
  var H = 'h' + (p.level || 3);
  return h('article', { className: cx('sib-rcard', p.image && 'has-img', p.className), 'data-cursor': 'read' },
    p.image && h(ImagePlaceholder, Object.assign({ ratio: '16 / 9', tone: 'blue', className: 'sib-rcard__img' }, p.image)),
    h('div', { className: 'sib-rcard__top' }, h('span', { className: 'sib-rcard__no' }, p.number), h(PublicationLabel, { pub: 'research' }, p.type || 'Research brief'), p.sample && h(Tag, null, 'Sample')),
    h(H, { className: 'sib-rcard__title' }, h('a', { href: p.href || '#', className: 'sib-card__link' }, p.title)),
    p.finding && h('p', { className: 'sib-rcard__finding' }, h('span', { className: 'sib-rcard__label' }, 'Key finding'), p.finding),
    p.children,
    h('dl', { className: 'sib-rcard__facts' },
      p.method && h(Fragment, null, h('dt', null, 'Method'), h('dd', null, p.method)),
      p.source && h(Fragment, null, h('dt', null, 'Sources'), h('dd', null, p.source)),
      p.pages && h(Fragment, null, h('dt', null, 'Length'), h('dd', null, p.pages))),
    p.download && h('a', { className: 'sib-rcard__dl', href: p.download }, h(Icon, { name: 'download', size: 18 }), 'Download PDF', h(VisuallyHidden, null, ': ' + p.title)));
}

function PodcastCard(p) {
  var H = 'h' + (p.level || 3);
  return h('article', { className: cx('sib-pcard', p.className), 'data-cursor': 'listen' },
    p.art ? h('div', { className: 'sib-pcard__art has-art', 'aria-hidden': 'true' }, h('img', { src: p.art.src, srcSet: p.art.srcSet, sizes: p.art.sizes || '(min-width: 560px) 200px, 90vw', alt: '', loading: 'lazy', decoding: 'async' }), h('span', { className: 'sib-pcard__chip' }, 'Ep. ' + p.episode), p.art.sample && h('span', { className: 'sib-img__badge' }, 'Sample image'))
      : h('div', { className: 'sib-pcard__art', 'aria-hidden': 'true' }, h('span', { className: 'sib-pcard__ring' }), h('span', { className: 'sib-pcard__ep' }, 'Ep.', p.episode)),
    h('div', { className: 'sib-pcard__body' },
      h(PublicationLabel, { pub: 'podcast' }),
      h(H, { className: 'sib-pcard__title' }, h('a', { href: p.href || '#', className: 'sib-card__link' }, p.title)),
      p.description && h('p', { className: 'sib-pcard__desc' }, p.description),
      h('p', { className: 'sib-pcard__meta' }, h(Icon, { name: 'clock', size: 16 }), p.duration, p.date && ' · ' + p.date),
      p.links && h('ul', { className: 'sib-pcard__links', 'aria-label': 'Listen on' }, p.links.map(function (l) { return h('li', { key: l.label }, h(TextLink, { href: l.href, external: true }, l.label)); }))));
}

function AuthorCard(p) {
  var initials = p.initials || (p.name || '').split(/\s+/).map(function (s) { return s.replace(/[^A-Za-z]/g, '')[0] || ''; }).join('').slice(0, 2);
  var H = 'h' + (p.level || 3);
  return h('article', { className: cx('sib-author', p.size === 'l' && 'is-large', p.className) },
    p.photo ? h('span', { className: 'sib-author__avatar has-photo' }, h('img', Object.assign({ alt: '', loading: 'lazy', decoding: 'async' }, p.photo))) : h('span', { className: 'sib-author__avatar', 'aria-hidden': 'true' }, initials),
    h('div', { className: 'sib-author__body' },
      h(H, { className: 'sib-author__name' }, p.href ? h('a', { href: p.href, className: 'sib-card__link' }, p.name) : p.name),
      p.role && h('p', { className: 'sib-author__role' }, p.role),
      p.bio && h('p', { className: 'sib-author__bio' }, p.bio),
      p.topics && h('ul', { className: 'sib-author__topics', 'aria-label': 'Writes about' }, p.topics.map(function (t) { return h('li', { key: t }, h(Tag, null, t)); }))));
}

function EventCard(p) {
  var H = 'h' + (p.level || 3);
  return h('article', { className: cx('sib-event', p.image && 'has-img', p.className) },
    h('div', { className: 'sib-event__date' }, h('span', { className: 'sib-event__day' }, p.day), h('span', { className: 'sib-event__month' }, p.month)),
    h('div', { className: 'sib-event__body' },
      h('p', { className: 'sib-card__kicker' }, p.format || 'Event', p.status && h(Tag, { tone: p.status === 'open' ? 'new' : 'neutral' }, p.status === 'open' ? 'Registration open' : p.status)),
      h(H, { className: 'sib-event__title' }, h('a', { href: p.href || '#', className: 'sib-card__link' }, p.title)),
      h('p', { className: 'sib-event__meta' }, h(Icon, { name: 'events', size: 16 }), p.location, p.time && h(Fragment, null, h('span', { className: 'sib-event__sep' }), h(Icon, { name: 'clock', size: 16 }), p.time))),
    p.image && h(ImagePlaceholder, Object.assign({ ratio: '3 / 2', tone: 'lilac', className: 'sib-event__img' }, p.image)));
}

function PullQuote(p) {
  return h('figure', { className: cx('sib-quote', p.tone && 'sib-quote--' + p.tone, p.className) },
    h('blockquote', null, h('p', null, p.children)), p.cite && h('figcaption', null, p.cite));
}

function BigQuestion(p) {
  var H = 'h' + (p.level || 2);
  return h('section', { className: cx('sib-bigq', p.className), 'aria-labelledby': 'bigq-title' },
    p.art
      ? h('div', { className: 'sib-bigq__head has-art' },
          h('div', { className: 'sib-bigq__text' }, h('p', { className: 'sib-bigq__kicker' }, p.kicker || 'The Big Question'), h(H, { id: 'bigq-title', className: 'sib-bigq__q' }, p.question), p.intro && h('p', { className: 'sib-bigq__intro' }, p.intro)),
          h('figure', { className: 'sib-bigq__art' }, h('img', { src: p.art.src, srcSet: p.art.srcSet, sizes: p.art.sizes, alt: p.art.alt || '', loading: 'lazy', decoding: 'async', style: p.art.focus ? { objectPosition: p.art.focus } : undefined })))
      : h('div', { className: 'sib-bigq__head' }, h('p', { className: 'sib-bigq__kicker' }, p.kicker || 'The Big Question'), h(H, { id: 'bigq-title', className: 'sib-bigq__q' }, p.question), p.intro && h('p', { className: 'sib-bigq__intro' }, p.intro)),
    h('ol', { className: 'sib-bigq__views' }, (p.viewpoints || []).map(function (v, i) {
      return h('li', { key: i, className: 'sib-bigq__view' }, h('span', { className: 'sib-bigq__n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
        h('p', { className: 'sib-bigq__label' }, v.label), h('p', { className: 'sib-bigq__sum' }, v.summary), v.source && h('p', { className: 'sib-bigq__src' }, 'Source: ', v.source), v.href && h('a', { href: v.href, className: 'sib-bigq__more' }, 'Read this view', h(VisuallyHidden, null, ': ' + v.label), ' →'));
    })),
    p.related && h('div', { className: 'sib-bigq__related' }, h('p', { className: 'sib-bigq__kicker' }, 'Related reading'), h('ul', null, p.related.map(function (r, i) { return h('li', { key: i }, h('a', { href: r.href }, r.label)); }))));
}

/* ---------- Footnotes & citations ---------- */
function FootnoteRef(p) {
  return h('sup', { className: 'sib-fnref' }, h('a', { href: '#fn-' + p.n, id: 'fnref-' + p.n, 'aria-label': 'Footnote ' + p.n }, p.n));
}
function Footnotes(p) {
  return h('section', { className: cx('sib-footnotes', p.className), 'aria-labelledby': 'fn-title' },
    h('h2', { id: 'fn-title', className: 'sib-footnotes__title' }, p.title || 'Notes'),
    h('ol', null, p.items.map(function (it, i) {
      return h('li', { key: i, id: 'fn-' + (i + 1) }, it, ' ', h('a', { href: '#fnref-' + (i + 1), className: 'sib-footnotes__back', 'aria-label': 'Back to reference ' + (i + 1) }, '↩'));
    })));
}
function Citation(p) {
  var _c = useState(false), copied = _c[0], setCopied = _c[1];
  var text = p.text;
  return h('div', { className: cx('sib-cite', p.className) },
    h('p', { className: 'sib-cite__label' }, h(Icon, { name: 'citation', size: 18 }), p.label || 'Cite this'),
    h('p', { className: 'sib-cite__text' }, text),
    h('button', { type: 'button', className: 'sib-cite__copy', onClick: function () { try { navigator.clipboard.writeText(text); } catch (e) { } setCopied(true); setTimeout(function () { setCopied(false); }, 2000); } }, h(Icon, { name: 'link', size: 16 }), copied ? 'Copied' : 'Copy citation'),
    h('span', { className: 'sib-vh', 'aria-live': 'polite' }, copied ? 'Citation copied to clipboard' : ''));
}

/* ---------- Data ---------- */
function BarChart(p) {
  var data = p.data, max = p.max || Math.max.apply(null, data.map(function (d) { return d.value; }));
  var _h = useState(-1), hov = _h[0], setHov = _h[1];
  var _t = useState(false), table = _t[0], setTable = _t[1];
  var tid = useUid('chart');
  var W = 600, H = p.height || 240, padL = 8, padB = 28, padT = 24, bw = (W - padL * 2) / data.length;
  var fmt = function (v) { return (p.format ? p.format(v) : v) + (p.unit || ''); };
  return h('figure', { className: cx('sib-chart', p.className), 'aria-labelledby': tid },
    h('div', { className: 'sib-chart__head' },
      h('p', { id: tid, className: 'sib-chart__title' }, p.title, p.sample && h(Tag, null, 'Sample data')),
      h('button', { type: 'button', className: 'sib-chart__toggle', 'aria-pressed': table, onClick: function () { setTable(!table); } }, table ? 'Show chart' : 'Show table')),
    table ? h('table', { className: 'sib-table' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, p.xLabel || 'Category'), h('th', { scope: 'col' }, p.yLabel || 'Value'))),
      h('tbody', null, data.map(function (d, i) { return h('tr', { key: i }, h('th', { scope: 'row' }, d.label), h('td', null, fmt(d.value))); })))
      : h('div', { className: 'sib-chart__plot' },
        h('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': p.title + ': ' + data.map(function (d) { return d.label + ' ' + fmt(d.value); }).join(', ') },
          [0.25, 0.5, 0.75, 1].map(function (g) { var y = H - padB - (H - padB - padT) * g; return h('line', { key: g, x1: 0, x2: W, y1: y, y2: y, className: 'sib-chart__grid' }); }),
          data.map(function (d, i) {
            var bh = (H - padB - padT) * d.value / max, x = padL + i * bw + bw * 0.18, w = bw * 0.64, y = H - padB - bh;
            var hl = d.label === p.highlight;
            return h('g', { key: i, onMouseEnter: function () { setHov(i); }, onMouseLeave: function () { setHov(-1); } },
              h('rect', { x: padL + i * bw, y: padT, width: bw, height: H - padT - padB + 20, fill: 'transparent' }),
              h('path', { d: 'M' + x + ' ' + (H - padB) + 'V' + (y + 4) + 'q0 -4 4 -4h' + (w - 8) + 'q4 0 4 4V' + (H - padB) + 'z', className: cx('sib-chart__bar', hl && 'is-hl', hov === i && 'is-hover') }),
              (hl || hov === i) && h('text', { x: x + w / 2, y: y - 8, textAnchor: 'middle', className: 'sib-chart__val' }, fmt(d.value)),
              h('text', { x: x + w / 2, y: H - 8, textAnchor: 'middle', className: 'sib-chart__x' }, d.label));
          }),
          h('line', { x1: 0, x2: W, y1: H - padB, y2: H - padB, className: 'sib-chart__axis' }))),
    (p.source || p.caption) && h('figcaption', { className: 'sib-chart__cap' }, p.caption, p.source && h('span', { className: 'sib-chart__src' }, 'Source: ' + p.source)));
}

function ProgressRing(p) {
  var v = Math.max(0, Math.min(1, p.value || 0)), r = 18, c = 2 * Math.PI * r, s = p.size || 48;
  return h('span', { className: cx('sib-ring', p.className), role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v * 100), 'aria-label': p.label || 'Progress', style: { width: s, height: s } },
    h('svg', { viewBox: '0 0 44 44', width: s, height: s, 'aria-hidden': 'true' },
      h('circle', { cx: 22, cy: 22, r: r, className: 'sib-ring__track' }),
      h('circle', { cx: 22, cy: 22, r: r, className: 'sib-ring__value', strokeDasharray: (c * v) + ' ' + c, transform: 'rotate(-90 22 22)' })),
    p.showValue !== false && h('span', { className: 'sib-ring__num' }, Math.round(v * 100) + '%'));
}

function ReadingProgress(p) {
  var _v = useState(0), v = _v[0], setV = _v[1];
  useEffect(function () {
    function on() { var el = p.target ? document.querySelector(p.target) : document.documentElement; var r = el.getBoundingClientRect(); var total = el.scrollHeight - window.innerHeight; var done = Math.min(1, Math.max(0, (-r.top) / Math.max(1, (el === document.documentElement ? total : r.height - window.innerHeight)))); setV(done); }
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return function () { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [p.target]);
  return h('div', { className: 'sib-readbar', 'aria-hidden': 'true' }, h('span', { style: { transform: 'scaleX(' + v + ')' } }));
}

/* ---------- Audio ---------- */
function fmtTime(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function AudioPlayer(p) {
  var total = p.duration || 2280;
  var _pl = useState(false), playing = _pl[0], setPlaying = _pl[1];
  var _t = useState(0), t = _t[0], setT = _t[1];
  var _r = useState(1), rate = _r[0], setRate = _r[1];
  var audio = useRef(null), timer = useRef(null);
  useEffect(function () {
    if (p.src) return;
    if (playing) { timer.current = setInterval(function () { setT(function (x) { if (x + rate >= total) { setPlaying(false); return total; } return x + rate; }); }, 1000); }
    return function () { clearInterval(timer.current); };
  }, [playing, rate, p.src]);
  function toggle() { if (p.src && audio.current) { if (playing) audio.current.pause(); else audio.current.play(); } setPlaying(!playing); }
  function seek(v) { setT(v); if (audio.current) audio.current.currentTime = v; }
  var bars = useMemo(function () { var a = []; for (var i = 0; i < 64; i++) a.push(6 + Math.round(Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 26)); return a; }, []);
  var pct = t / total;
  return h('section', { className: cx('sib-player', p.compact && 'is-compact', p.className), 'aria-label': 'Audio player: ' + p.title },
    p.src && h('audio', { ref: audio, src: p.src, preload: 'none', onTimeUpdate: function (e) { setT(e.target.currentTime); }, onEnded: function () { setPlaying(false); } }),
    p.art && h('img', { className: 'sib-player__art', src: p.art.src || p.art, srcSet: p.art.srcSet, sizes: '96px', alt: '', 'aria-hidden': 'true', width: 96, height: 96 }),
    h('button', { type: 'button', className: 'sib-player__play', onClick: toggle, 'aria-label': (playing ? 'Pause' : 'Play') + ': ' + p.title, 'data-cursor': 'listen' }, h(Icon, { name: playing ? 'pause' : 'play', size: 32 })),
    h('div', { className: 'sib-player__main' },
      h('p', { className: 'sib-player__title' }, p.kicker && h('span', { className: 'sib-player__kicker' }, p.kicker), p.title),
      h('div', { className: 'sib-player__wave', 'aria-hidden': 'true' }, bars.map(function (b, i) { return h('span', { key: i, className: i / bars.length <= pct ? 'is-played' : '', style: { height: b } }); })),
      h('div', { className: 'sib-player__row' },
        h('span', { className: 'sib-player__time' }, fmtTime(t)),
        h('input', { type: 'range', min: 0, max: total, step: 1, value: t, onChange: function (e) { seek(+e.target.value); }, className: 'sib-player__seek', 'aria-label': 'Seek', 'aria-valuetext': fmtTime(t) + ' of ' + fmtTime(total) }),
        h('span', { className: 'sib-player__time' }, fmtTime(total)),
        h('button', { type: 'button', className: 'sib-player__rate', onClick: function () { var r = { 1: 1.25, 1.25: 1.5, 1.5: 2, 2: 1 }[rate]; setRate(r); if (audio.current) audio.current.playbackRate = r; }, 'aria-label': 'Playback speed ' + rate + ' times' }, rate + '×')),
      (p.transcriptHref || !p.src) && h('p', { className: 'sib-player__foot' }, p.transcriptHref && h('a', { href: p.transcriptHref }, 'Read the transcript'), !p.src && h('span', null, 'Prototype: simulated playback, no audio file. Never autoplays.'))));
}

/* ---------- States ---------- */
function EmptyState(p) {
  return h('div', { className: cx('sib-state', 'sib-state--empty', p.className) },
    h('span', { className: 'sib-state__mark', 'aria-hidden': 'true' }, h('span', null)), h('p', { className: 'sib-state__title' }, p.title || 'Nothing in this bubble yet.'),
    h('p', { className: 'sib-state__body' }, p.body || 'Try another topic, or clear the filters.'), p.action && h(Button, { variant: 'secondary', onClick: p.action.onClick, href: p.action.href }, p.action.label));
}
function LoadingState(p) {
  if (p.kind === 'skeleton') return h('div', { className: 'sib-skeleton', role: 'status', 'aria-label': p.label || 'Loading' }, [0, 1, 2].map(function (i) { return h('div', { key: i, className: 'sib-skeleton__card' }, h('span', { className: 'sib-skeleton__img' }), h('span', { className: 'sib-skeleton__line' }), h('span', { className: 'sib-skeleton__line is-short' })); }));
  return h('div', { className: cx('sib-state', 'sib-state--loading', p.className), role: 'status' }, h('span', { className: 'sib-loader', 'aria-hidden': 'true' }, h('span', null), h('span', null), h('span', null)), h('p', { className: 'sib-state__body' }, p.label || 'Loading…'));
}
function ErrorState(p) {
  return h('div', { className: cx('sib-state', 'sib-state--error', p.className), role: 'alert' },
    h('span', { className: 'sib-state__mark is-error', 'aria-hidden': 'true' }, h(Icon, { name: 'close', size: 28 })), h('p', { className: 'sib-state__title' }, p.title || 'That didn’t load.'),
    h('p', { className: 'sib-state__body' }, p.body || 'Check your connection and try again. If it keeps happening, tell us at [contact email].'), p.onRetry && h(Button, { variant: 'secondary', onClick: p.onRetry }, 'Try again'));
}
function NotFound(p) {
  return h('section', { className: cx('sib-404', p.className), 'aria-labelledby': 'nf-title' },
    h('div', { className: 'sib-404__art', 'aria-hidden': 'true' }, h('span', { className: 'sib-404__d' }, '4'), h('span', { className: 'sib-404__o' }), h('span', { className: 'sib-404__d' }, '4')),
    h('h1', { id: 'nf-title', className: 'sib-404__title' }, 'This page drifted out of the bubble.'),
    h('p', { className: 'sib-404__body' }, 'The link may be old, or the page may have moved. Try searching, or start from one of these.'),
    h('div', { className: 'sib-404__actions' }, h(Button, { href: p.homeHref || '#/', iconEnd: 'arrow-right' }, 'Go to the homepage'), h(Button, { variant: 'secondary', href: p.topicsHref || '#/topics' }, 'Explore topics')));
}

/* ---------- Footer ---------- */
function Footer(p) {
  return h('footer', { className: cx('sib-footer', 'sib-footer--inst', p.className) },
    h('div', { className: 'sib-footer__inner' },
      h('div', { className: 'sib-footer__top' },
        h('div', { className: 'sib-footer__brand' }, h(Logo, { height: 64, tone: 'colour', title: 'SIB°' }),
          h('p', { className: 'sib-footer__name' }, 'Social Issues Bubble.'),
          h('p', { className: 'sib-footer__sub' }, p.tagline || 'Independent perspectives. Interconnected issues.')),
        h('div', { className: 'sib-footer__news' }, h(NewsletterForm, { tone: 'inverse', title: p.newsletterTitle || 'The Bubble Brief', description: p.newsletterDesc }))),
      h('nav', { className: 'sib-footer__cols', 'aria-label': 'Footer' }, (p.columns || []).map(function (c) {
        return h('div', { key: c.title }, h('p', { className: 'sib-footer__h' }, c.title), h('ul', null, c.links.map(function (l) { return h('li', { key: l.label }, h('a', { href: l.href }, l.label)); })));
      }))),
    h('div', { className: 'sib-footer__base' },
      h('ul', { className: 'sib-footer__social', 'aria-label': 'SIB° elsewhere' }, (p.social || []).map(function (s) { return h('li', { key: s.label }, h(TextLink, { href: s.href, external: true }, s.label)); })),
      h('p', { className: 'sib-footer__legal' }, p.legal || '© Social Issues Bubble (SIB°).')),
    h('div', { className: 'sib-footer__giant', 'aria-hidden': 'true' }, h(Logo, { variant: 'secondary', height: 120, decorative: true })));
}

/* ---------- Cursor ---------- */
function BubbleCursor(p) {
  var ref = useRef(null);
  var _l = useState(''), label = _l[0], setLabel = _l[1];
  var _on = useState(false), on = _on[0], setOn = _on[1];
  useEffect(function () {
    if (p.enabled === false || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    setOn(true);
    var x = -100, y = -100, tx = -100, ty = -100, raf;
    var calm = prefersReducedMotion();
    var LABELS = { read: 'Read', explore: 'Explore', view: 'View', listen: 'Listen', external: '↗' };
    function move(e) { tx = e.clientX; ty = e.clientY; var t = e.target.closest && e.target.closest('[data-cursor]'); setLabel(t ? LABELS[t.getAttribute('data-cursor')] || '' : ''); }
    function loop() { x += (tx - x) * (calm ? 1 : 0.28); y += (ty - y) * (calm ? 1 : 0.28); if (ref.current) ref.current.style.transform = 'translate(' + x + 'px,' + y + 'px)'; raf = requestAnimationFrame(loop); }
    function leave() { tx = ty = -100; }
    window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return function () { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, [p.enabled]);
  if (!on) return null;
  return h('div', { ref: ref, className: cx('sib-cursor', label && 'has-label', label === '↗' && 'is-external'), 'aria-hidden': 'true' }, h('span', null, label));
}

var SIB = {
  Icon: Icon, Logo: Logo, PublicationLabel: PublicationLabel,
  Button: Button, IconButton: IconButton, TextLink: TextLink, Tag: Tag, TopicFilter: TopicFilter, Dropdown: Dropdown,
  SectionHeader: SectionHeader, Ticker: Ticker, IssueBubble: IssueBubble, IssueMap: IssueMap,
  SiteHeader: SiteHeader, MobileMenu: MobileMenu, Breadcrumbs: Breadcrumbs, Pagination: Pagination, Tabs: Tabs, Accordion: Accordion, Modal: Modal,
  TextField: TextField, SearchField: SearchField, Select: Select, Checkbox: Checkbox, Notice: Notice, NewsletterForm: NewsletterForm,
  ImagePlaceholder: ImagePlaceholder, ImageFigure: ImageFigure, Gallery: Gallery, VideoEmbed: VideoEmbed,
  ArticleCard: ArticleCard, ResearchCard: ResearchCard, PodcastCard: PodcastCard, AuthorCard: AuthorCard, EventCard: EventCard,
  PullQuote: PullQuote, BigQuestion: BigQuestion, FootnoteRef: FootnoteRef, Footnotes: Footnotes, Citation: Citation,
  BarChart: BarChart, ProgressRing: ProgressRing, ReadingProgress: ReadingProgress, AudioPlayer: AudioPlayer,
  EmptyState: EmptyState, LoadingState: LoadingState, ErrorState: ErrorState, NotFound: NotFound,
  Footer: Footer, BubbleCursor: BubbleCursor, VisuallyHidden: VisuallyHidden
};
__SIB = SIB;

})();

/** The SIB° design system: every component, keyed by name (SIB.Button, SIB.IssueMap, …). */
export default __SIB;
