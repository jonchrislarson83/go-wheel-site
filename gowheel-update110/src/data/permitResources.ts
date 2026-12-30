// Link directory for /permits-and-conditions. Descriptions are short on purpose: do not copy regulations here.
export type Link = { name: string; url: string; note: string };
export type Group = { id: string; title: string; intro?: string; links: Link[]; after?: string };
const U = 'https://';
export const permitGroups: Group[] = [
  { id: 'campfire', title: 'Campfire permits & fire restrictions', links: [
    { name: 'BLM California fire restrictions', url: U+'www.blm.gov/programs/fire/regional-info/california/fire-restrictions', note: 'Restrictions on BLM land in California.' },
    { name: 'CAL FIRE incidents', url: U+'www.fire.ca.gov/incidents', note: 'Current California wildfire incidents.' },
    { name: 'InciWeb', url: U+'inciweb.wildfire.gov/', note: 'Federal incident information.' },
    { name: 'Watch Duty', url: U+'www.watchduty.org/', note: 'Real-time wildfire alerts and maps.' },
    { name: 'National Interagency Fire Center (NIFC)', url: U+'www.nifc.gov/', note: 'National fire situation and preparedness levels.' },
  ] },
  { id: 'access', title: 'National forests, trail access & closures',
    intro: 'A Motor Vehicle Use Map (MVUM) shows which roads and trails are open to which vehicles. Closure orders and emergency closures can supersede what a map shows, so check the forest alerts page too.',
    links: [
    { name: 'USFS Pacific Southwest Region (Region 5)', url: U+'www.fs.usda.gov/r05', note: 'All California national forests.' },
    { name: 'Motor Vehicle Use Maps (MVUM) and how to read them', url: U+'www.fs.usda.gov/visit/maps/mvum-faq', note: 'What an MVUM is and how to use it.' },
    { name: 'USFS Interactive Visitor Map', url: U+'www.fs.usda.gov/ivm/', note: 'Forest Service roads, trails and recreation sites.' },
    { name: 'BLM California', url: U+'www.blm.gov/california', note: 'Public land managed by BLM in California.' },
    { name: 'BLM Maps', url: U+'www.blm.gov/maps', note: 'BLM map products.' },
    { name: 'BLM National Data Viewer', url: U+'gbp-blm-egis.hub.arcgis.com/', note: 'BLM land data in an online viewer.' },
  ] },
  { id: 'ohv', title: 'OHV registration, permits & state parks', links: [
    { name: 'California OHMVR Division', url: U+'ohv.parks.ca.gov/', note: 'State OHV program home page.' },
    { name: 'OHV registration and green/red sticker info', url: U+'ohv.parks.ca.gov/?page_id=26886', note: 'State Parks page on OHV registration.' },
    { name: 'DMV: register an off-highway vehicle', url: U+'www.dmv.ca.gov/portal/vehicle-registration/register-an-off-highway-vehicle-ohv/', note: 'The DMV registration page.' },
    { name: 'Nonresident OHV information', url: U+'ohv.parks.ca.gov/?page_id=25669', note: 'Out-of-state vehicles.' },
    { name: 'OHV FAQ', url: U+'ohv.parks.ca.gov/?page_id=26294', note: 'Frequently asked questions.' },
    { name: 'SVRA passes and fees', url: U+'ohv.parks.ca.gov/?page_id=25760', note: 'Day-use and camping fees for the state parks below.' },
    { name: 'California State Parks', url: U+'www.parks.ca.gov/', note: 'Main State Parks site.' },
  ], after: 'svra' },
  { id: 'roads', title: 'Road, weather & snow conditions', links: [
    { name: 'Caltrans QuickMap', url: U+'quickmap.dot.ca.gov/', note: 'Chain controls, closures and cameras.' },
    { name: 'Caltrans road conditions', url: U+'roads.dot.ca.gov/', note: 'Highway conditions by route.' },
    { name: 'National Weather Service', url: U+'www.weather.gov/', note: 'Forecasts and warnings.' },
    { name: 'NWS Sacramento', url: U+'www.weather.gov/sto/', note: 'Northern California and the western Sierra.' },
    { name: 'NWS Reno', url: U+'www.weather.gov/rev/', note: 'Tahoe and the eastern Sierra.' },
    { name: 'California Data Exchange Center (CDEC)', url: U+'cdec.water.ca.gov/', note: 'Snow, reservoir and river data.' },
    { name: 'NRCS Snow & Water Interactive Map', url: U+'www.nrcs.usda.gov/resources/data-and-reports/snow-and-water-interactive-map', note: 'Snowpack and water supply.' },
    { name: 'Sierra Avalanche Center', url: U+'www.sierraavalanchecenter.org/', note: 'Avalanche and snow conditions.' },
    { name: 'USGS Water Data', url: U+'waterdata.usgs.gov/', note: 'Stream gauges. A gauge reading does not tell you a crossing is safe.' },
  ] },
  { id: 'camping', title: 'Camping & trip planning', links: [
    { name: 'Recreation.gov', url: U+'www.recreation.gov/', note: 'Federal campgrounds and permits.' },
    { name: 'ReserveCalifornia', url: U+'www.reservecalifornia.com/', note: 'State park campsite reservations.' },
    { name: 'America the Beautiful passes', url: U+'www.nps.gov/planyourvisit/passes.htm', note: 'Federal recreation passes.' },
    { name: 'National Park Service', url: U+'www.nps.gov/', note: 'National parks and their rules.' },
    { name: 'Leave No Trace', url: U+'lnt.org/', note: 'Outdoor ethics.' },
    { name: 'Tread Lightly', url: U+'treadlightly.org/', note: 'Responsible motorized recreation.' },
  ] },
  { id: 'rubicon', title: 'Rubicon Trail resources', links: [
    { name: 'Rubicon Trail Foundation', url: U+'rubicontrailfoundation.org/', note: 'Trail conditions, volunteer work and membership.' },
    { name: 'El Dorado County: Rubicon Trail', url: U+'www.eldoradocounty.ca.gov/Land-Use/Parks-Trails/Rubicon-Trail', note: 'County information for the trail.' },
    { name: 'Placer County: McKinney-Rubicon OHV Trail', url: U+'www.placer.ca.gov/1548/McKinney-Rubicon-OHV-Trail', note: 'The Placer County side.' },
    { name: 'Lake Tahoe Basin Management Unit: Rubicon Trail', url: U+'fs.usda.gov/r05/laketahoebasin/recreation/trails/rubicon-trail-forest-road-14n34', note: 'Forest Service page for the trail.' },
    { name: 'Jeepers Jamboree', url: U+'jeepersjamboree.com/', note: 'Guided trail events. A separate organization from Jeep Jamboree USA.' },
    { name: 'Jeep Jamboree USA', url: U+'jeepjamboreeusa.com/', note: 'Guided trail events nationwide.' },
  ] },
];
export const svra: Link[] = [
  { name: 'All State Vehicular Recreation Areas (SVRAs)', url: U+'ohv.parks.ca.gov/?page_id=1170', note: 'Prairie City, Carnegie, Hollister Hills, Clay Pit, Hungry Valley, Oceano Dunes, Ocotillo Wells, Eastern Kern County Onyx Ranch and Heber Dunes.' },
  { name: 'Hollister Hills SVRA', url: U+'ohv.parks.ca.gov/?page_id=1179', note: 'Official park page.' },
  { name: 'Carnegie SVRA', url: U+'www.parks.ca.gov/?page_id=410', note: 'Official park page.' },
  { name: 'Clay Pit SVRA', url: U+'ohv.parks.ca.gov/?page_id=25572', note: 'Official park page.' },
];
export const forestSlugs: [string, string][] = [
  ['Eldorado','eldorado'],['Tahoe','tahoe'],['Stanislaus','stanislaus'],['Sierra','sierra'],['Plumas','plumas'],['Lassen','lassen'],['Mendocino','mendocino'],['Shasta-Trinity','shasta-trinity'],['Modoc','modoc'],['Klamath','klamath'],['Six Rivers','sixrivers'],['Inyo','inyo'],['Lake Tahoe Basin Management Unit','laketahoebasin'],
];

export type Club = { name: string; url: string; note: string };
export const clubForums: Club[] = [
  { name: 'Cal4Wheel', url: U+'cal4wheel.com/', note: 'The California Four Wheel Drive Association.' },
  { name: 'Cal4Wheel Northern District clubs', url: U+'www.cal4wheel.org/CA4WD/Shared_Content/Contacts/North_District_Clubs.aspx', note: 'Clubs in Northern California.' },
  { name: 'NAXJA', url: U+'naxja.org/', note: 'Jeep Cherokee and Comanche community.' },
  { name: 'IH8MUD', url: U+'forum.ih8mud.com/', note: 'Toyota Land Cruiser and Toyota 4x4.' },
  { name: 'JeepForum', url: U+'www.jeepforum.com/', note: 'General Jeep community.' },
  { name: 'JL Wrangler Forums', url: U+'www.jlwranglerforums.com/', note: 'Wrangler JL owners.' },
  { name: 'Pirate4x4', url: U+'www.pirate4x4.com/', note: 'Fabrication and rock crawling.' },
  { name: 'Bronco6G', url: U+'www.bronco6g.com/', note: 'Ford Bronco owners.' },
  { name: 'Ranger6G', url: U+'www.ranger6g.com/', note: 'Ford Ranger owners.' },
];
export const advocacy: Club[] = [
  { name: 'Rubicon Trail Foundation (RTF)', url: U+'rubicontrailfoundation.org/', note: 'Keeps the Rubicon Trail open through trail work, education and advocacy.' },
  { name: 'Cal4Wheel', url: U+'cal4wheel.com/', note: 'California four-wheel-drive clubs working on access and stewardship.' },
  { name: 'BlueRibbon Coalition (Sharetrails.org)', url: U+'www.sharetrails.org/', note: 'National advocacy for responsible recreation access.' },
  { name: 'United Four Wheel Drive Associations', url: U+'www.ufwda.org/', note: 'National association of four-wheel-drive groups.' },
  { name: 'Tread Lightly', url: U+'treadlightly.org/', note: 'Education on responsible motorized recreation.' },
  { name: 'Leave No Trace', url: U+'lnt.org/', note: 'Outdoor ethics and training.' },
  { name: 'Off-Road Business Association (ORBA)', url: U+'orba.biz/', note: 'Industry group for off-road businesses.' },
];
