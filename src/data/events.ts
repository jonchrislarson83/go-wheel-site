// status: 'confirmed' = dates checked on the organizer's own website. 'tentative' = dates come from a third-party calendar or are provisional. No status = not re-checked.
// Add events here. date is YYYY-MM-DD. For multi-day events add end: 'YYYY-MM-DD'. Past events hide themselves.
export const events: { date: string; end?: string; title: string; note: string; url: string; where?: string; time?: string; details?: string; status?: 'confirmed' | 'tentative' }[] = [
  { date: '2026-12-09', title: 'El Dorado County Rubicon Trail OHMVR grant public meeting', time: '5:30 to 7 p.m.', note: '5:30 to 7 p.m.', url: '' },
  { date: '2026-12-14', title: 'CORVA board meeting', note: '', url: 'https://corva.org/' },
  { date: '2027-01-15', end: '2027-01-17', title: 'Cal4Wheel Winter Fun Festival', where: 'Grass Valley', note: 'January 15 to 17. Nevada County Fairgrounds, Grass Valley. Cal4Wheel. Runs fill up fast, so register early.', url: 'https://www.cal4wheel.com/winter-fun-festival', status: 'confirmed' },
  { date: '2027-01-21', end: '2027-02-06', title: 'King of the Hammers', where: 'Johnson Valley OHV area', note: 'January 21 to February 6. Johnson Valley OHV area. A third-party calendar lists these dates as provisional and subject to permits, with the main week January 28 to February 6. Confirm dates with the organizer.', url: 'https://kingofthehammers.com', status: 'tentative' },
  { date: '2027-03-12', title: "Bakersfield Sportsman's Show", note: '', url: '' },
  { date: '2027-03-13', end: '2027-03-14', title: 'Overland Expo SoCal', where: 'OC Fair & Event Center, Costa Mesa', note: 'March 13 to 14. OC Fair & Event Center, Costa Mesa. Overlanding gear, classes and exhibitors. Sat 9 to 5, Sun 9 to 4.', url: 'https://www.overlandexpo.com/socal/' },
  { date: '2027-03-20', title: 'Southern California Skillz Day at Hungry Valley', note: '', url: '' },
  { date: '2027-06-19', title: 'Big Bear Forest Fest', note: '', url: '' },
  { date: '2027-09-11', title: 'Cantina For The Con (Rubicon Trail Foundation fundraiser)', where: "Robb's Resort, Ice House Road", note: 'Robb\'s Resort, Ice House Road, 10 a.m. to 5 p.m. Confirm the date with the Rubicon Trail Foundation.', url: 'https://rubicontrailfoundation.org/?p=668' },
  { date: '2026-12-07', end: '2026-12-10', title: 'Jeep Jamboree USA registration opens', where: 'Online registration', note: 'Rubicon Expeditions (August and September): Dec 7, 5 p.m. Pacific. 30th Rubicon Trail Jamboree: Dec 8, noon. Rubicon Expedition XTREME: Dec 8, 5 p.m. Big Bear Jamboree: Dec 9, 5 p.m. Death Valley Jamboree: Dec 10, 4 p.m.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-01-15', end: '2027-01-17', title: 'Superstition Mountain Run', where: 'El Centro area', note: 'El Centro area. San Diego 4 Wheelers. Dates come from a third-party calendar. Confirm with the organizer.', url: 'https://sd4wheel.com', status: 'tentative' },
  { date: '2027-01-31', title: 'Jeep Jamboree USA: OPTIMA Rally', where: 'Johnson Valley', note: 'Johnson Valley. Jeep Jamboree USA. Date comes from a third-party calendar. Confirm with the organizer.', url: 'https://jeepjamboreeusa.com/trip/3rd-optima-rally-2027/', status: 'tentative' },
  { date: '2027-09-30', end: '2027-10-02', title: 'Jeep Adventure Academy: Rubicon Advanced Training', where: 'Rubicon Trail', note: 'Rubicon Trail. Jeep Adventure Academy. Dates come from a third-party calendar. Confirm with the organizer.', url: 'https://jeepadventureacademy.com/', status: 'tentative' },
  { date: '2027-10-28', end: '2027-10-30', title: 'Jeep Adventure Academy: Hollister', where: 'Hollister Hills', note: 'Hollister Hills. Jeep Adventure Academy. Dates come from a third-party calendar. Confirm with the organizer.', url: 'https://jeepadventureacademy.com/', status: 'tentative' },
  { date: '2027-01-23', title: 'Annual Crab and Tri-Tip Feed', where: 'Stockton', note: 'Stockton. Joaquin Jeepers.', url: 'https://www.joaquinjeepers.com/events' },
  { date: '2027-02-12', end: '2027-02-14', title: 'Cal4Wheel Convention', where: 'Sacramento', note: 'Sacramento. Cal4Wheel.', url: 'https://www.cal4wheel.com/convention', status: 'confirmed' },
  { date: '2027-03-10', end: '2027-03-13', title: 'Death Valley Experience', where: 'Stovepipe Wells', note: 'Stovepipe Wells. Cal4Wheel.', url: 'https://www.cal4wheel.com/death-valley-experience', status: 'confirmed' },
  { date: '2027-04-22', end: '2027-04-25', title: 'East Mojave Trek', where: 'Goffs', note: 'Goffs. Cal4Wheel.', url: 'https://www.cal4wheel.com/east-mojave-trek', status: 'confirmed' },
  { date: '2027-05-06', end: '2027-05-09', title: 'Molina Ghost Run', where: 'Hollister Hills SVRA', note: 'Hollister Hills SVRA. Cal4Wheel.', url: 'https://www.cal4wheel.com/molina-ghost-run', status: 'confirmed' },
  { date: '2027-05-28', end: '2027-05-31', title: 'Hi Desert Round-Up', where: 'Slash X Ranch', note: 'Slash X Ranch. Cal4Wheel.', url: 'https://www.cal4wheel.com/hi-desert-round-up', status: 'confirmed' },
  { date: '2027-06-10', end: '2027-06-12', title: '35th Big Bear Jeep Jamboree', where: 'Big Bear', note: 'Big Bear. Jeep Jamboree USA.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-06-23', end: '2027-06-27', title: '39th Annual Rubithon', where: 'Rubicon Trail', note: 'Rubicon Trail. Toyota Land Cruiser Association.', url: 'https://tlca.org/calendar/rubithon-2027/' },
  { date: '2027-07-09', end: '2027-07-11', title: '30th Rubicon Trail Jeep Jamboree', where: 'Rubicon Trail', note: 'Rubicon Trail. Jeep Jamboree USA.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-07-22', end: '2027-07-25', title: '75th Anniversary Jeepers Jamboree (4 day)', note: 'Rubicon Trail.', url: 'https://www.jeepersjamboree.com/' },
  { date: '2027-07-23', end: '2027-07-25', title: '75th Anniversary Jeepers Jamboree (3 day)', note: 'Rubicon Trail.', url: 'https://www.jeepersjamboree.com/' },
  { date: '2027-07-29', end: '2027-08-01', title: '49th Annual Rubicon Jamboree / Camp Rubicon', note: 'Rubicon Trail. Jeepers Jamboree.', url: 'https://www.jeepersjamboree.com/' },
  { date: '2027-08-05', end: '2027-08-08', title: 'Sierra Trek', where: 'Meadow Lake, near Truckee', note: 'Meadow Lake, near Truckee. Cal4Wheel.', url: 'https://www.cal4wheel.com/sierra-trek', status: 'confirmed' },
  { date: '2027-08-09', end: '2027-08-12', title: 'Rubicon Trail Expedition XTREME', note: 'Rubicon Trail. Jeep Jamboree USA.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-08-17', end: '2027-08-19', title: 'Rubicon Trail Expedition', note: 'Rubicon Trail. Jeep Jamboree USA.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-09-03', end: '2027-09-06', title: 'High Sierra Poker Run', where: 'Shaver Lake', note: 'Shaver Lake, Sierra National Forest. Cal4Wheel.', url: 'https://www.cal4wheel.com/high-sierra-poker-run', status: 'confirmed' },
  { date: '2027-09-14', end: '2027-09-16', title: 'Rubicon Trail Expedition', note: 'Rubicon Trail. Jeep Jamboree USA.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-11-04', end: '2027-11-06', title: 'Death Valley Jeep Jamboree', where: 'Death Valley', note: 'Death Valley.', url: 'https://jeepjamboreeusa.com/tripsregister/' },
  { date: '2027-11-12', end: '2027-11-14', title: 'Panamint Valley Days', where: 'Trona', note: 'Trona. Cal4Wheel.', url: 'https://www.cal4wheel.com/panamint-valley-days', status: 'confirmed' },
];

// Annual events whose 2027 dates are not announced yet. Move one into the list above when its date is published.
export const tbdEvents: { when: string; title: string; note: string; url: string }[] = [
  { when: 'March', title: 'Black Tie & Boots', note: 'Rubicon Trail Foundation. Location to be announced.', url: 'https://www.rubicontrailfoundation.org/portfolio/btb/' },
  { when: 'March', title: 'Three Rocks Mud Bog', note: 'Fresno County. Four Wheel Drive Club of Fresno.', url: 'https://www.fresno4x4.com/' },
  { when: 'March', title: 'Tierra Del Sol Desert Safari', note: 'Ocotillo Wells.', url: '' },
  { when: 'May', title: 'Head for the Hills: Blue Canyon Poker Run', note: 'Sierra National Forest. Four Wheel Drive Club of Fresno.', url: 'https://www.fresno4x4.com/' },
  { when: 'May', title: 'Go Topless Day', note: 'Prairie City SVRA.', url: '' },
  { when: 'June', title: '55th Annual Hi-Landers Poker Run', note: 'Rubicon and Ice House. Usually Flag Day weekend, so June 11 to 13 is possible, but the organizer has not confirmed it. Registration info is expected in late March.', url: 'https://hi-landers.com/Poker/PR_Reg/PR_Reg.html' },
  { when: 'September', title: '6th Annual Joaquin Jeepers Poker Run', note: 'Slick Rock Trail. The 2026 run was September 11 to 12. The 2027 date is not published yet.', url: 'https://www.joaquinjeepers.com/events' },
  { when: 'Dates unknown', title: 'Sierra Fest', note: 'Sierra Nevada. Check the organizer for 2027 dates.', url: '' },
];

// Clubs and runs worth watching. Their 2027 schedules are not verified.
export const watchList: { title: string; note: string; url: string }[] = [
  { title: 'Marlin Crawler Round-Up', note: 'Rubicon Trail.', url: 'https://www.marlincrawler.com/' },
  { title: 'Friends of Fordyce trail work parties', note: 'Fordyce Creek.', url: '' },
  { title: 'Friends of the Rubicon work parties', note: 'Rubicon Trail.', url: '' },
  { title: 'Rubicon Adopt-A-Trail work parties', note: 'Rubicon Trail Foundation.', url: 'https://www.rubicontrailfoundation.org/' },
  { title: 'Moonlight Madness', note: 'Shaver Lake area. Clovis Independent Four Wheelers.', url: '' },
  { title: 'MetalCloak off-road events', note: 'Prairie City SVRA.', url: 'https://metalcloak.com/' },
  { title: 'Gold Country Toy Run', note: 'Sacramento area. Hi-Landers.', url: 'https://hi-landers.com/' },
  { title: 'Strawberry Pass trail maintenance', note: 'Gold Hills Posse.', url: 'https://posse4x4.org/events' },
  { title: 'Mud Sweat & Gears monthly trail runs', note: 'Sonora and the Highway 108 corridor. Usually the fourth Saturday of the month.', url: '' },
  { title: 'Fresno 4WD Club trail runs', note: 'Dusy-Ershim, Red Lake, Swamp Lake and Coyote Lake.', url: 'https://www.fresno4x4.com/' },
];
