import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { called, CITIES, councilPath, cityClass, data, fullName, membersOf, result, seatVote, slug, standIn, type City, type Vote } from '../lib/council'
import { CitySwitch } from '../components/PickCity'
import { usePlace } from '../lib/place'

type Pick = 'yes' | 'no' | 'unsure'
interface Question { id: string; ask: string; background: string; money: string; pro: string; con: string }

const QUESTIONS: Record<City, Question[]> = {
 'San Antonio': [
  { id: 'sa-2026-08-17-ballot', ask: 'Put the city’s share of the Spurs arena on the November ballot?', background: 'Council had approved a nonbinding outline for a $1.3 billion arena. County voters had already approved the county’s share. State law did not require a city vote.', money: 'Up to $489 million from the city.', pro: 'Residents should get the chance to say yes or no to the city’s money.', con: 'Residents had already debated and voted on the county’s part, and another vote could delay the project.' },
  { id: 'sa-2026-10-29-dc', ask: 'Require council approval for every new data center?', background: 'Council also considered a stricter version from Mayor Jones and a looser one from the Zoning Commission. Each failed by one vote.', money: 'No cost figure is on file.', pro: 'Every proposed data center should come before council.', con: 'It goes too far, sets no clear standard, and leaves businesses unsure whether they are welcome.' },
  { id: 'sa-2026-09-17-budget', ask: 'Adopt the 2027 budget, with a higher property tax rate?', background: 'The city faced a shortfall. This was the first increase in the property tax rate since 1992.', money: 'A $4.4 billion budget. About $49 more a year for the average homestead, by KSAT’s count.', pro: 'Cuts would fall hardest on low-income residents, and losing services would cost everyone in the end.', con: 'The increase squeezed the middle class on top of higher fees, and moving some costs could have shrunk the shortfall.' },
  { id: 'sa-2026-09-17-police', ask: 'Add 10 police officers?', background: 'Two similar budget amendments failed with the same votes. They are counted once here.', money: 'One version cost $1.6 million. The other cost about $1.16 million. Both would have cut other programs and raised some fees to pay for it.', pro: 'More officers were a priority worth moving money for.', con: 'Adding officers this way was not strategic.' },
  { id: 'sa-2026-12-17-abolish', ask: 'Ask Congress to abolish Immigration and Customs Enforcement?', background: 'This was a resolution, which states a position. Council has no authority over the agency.', money: 'No city money was involved in the resolution as reported.', pro: 'It tells the federal government what this council wants, and it is one step in a longer effort.', con: 'The agency should be reformed rather than abolished, and that work belongs to Congress.' },
 ],
 Houston: [
  { id: 'hou-2024-06-12-firebonds', ask: 'Borrow up to $650 million to settle firefighters’ back pay?', background: 'Firefighters had gone years without a contract, and the city faced a court fight over what it owed them.', money: 'Up to $650 million in bonds. City officials put the full cost of the deal near $1.5 billion over 30 years, with interest.', pro: 'Waiting could mean a bigger bill if a court decides the amount.', con: 'Voters should decide, and it was unclear how the city would pay.' },
  { id: 'hou-2025-07-16-sidewalks', ask: 'Ban sitting or lying on downtown sidewalks at all hours?', background: 'The ban already ran from 7 a.m. to 11 p.m. in some areas. This made it all day and night in downtown and East Downtown.', money: 'No cost figure is on file.', pro: 'It could help keep people from dying on the street.', con: 'It could push homeless people into other parts of the city.' },
  { id: 'hou-2025-08-13-stormhousing', ask: 'Put $100 million of storm recovery money into housing?', background: 'Houston was getting $314.6 million in federal money after the 2024 windstorm and Hurricane Beryl. The first plan had $50 million for housing.', money: '$50 million more for housing, taken from backup power projects.', pro: 'It pays for both houses and apartments, half each. The minutes do not record members’ reasons.', con: 'It leaves less for backup power. The minutes do not record members’ reasons.' },
  { id: 'hou-2026-04-08-ice', ask: 'End the 30-minute wait for immigration agents?', background: 'Police had been told to wait 30 minutes for agents when someone they stopped had a civil immigration warrant. The change also requires regular reports.', money: 'No cost figure was on file at the time. The governor later threatened to pull about $114 million in state money.', pro: 'It keeps officers on solving crime.', con: 'Some members said it second-guesses police officers.' },
  { id: 'hou-2026-06-10-budget', ask: 'Adopt a $7.5 billion budget with a new trash fee?', background: 'The fee is $5 a month and could go up in later years.', money: '$7.5 billion in all. The fee was expected to bring in about $24 million in its first year.', pro: 'It pays for basic services without raising the property tax rate.', con: 'The city has a spending problem, and it was not clear what the fee would pay for.' },
 ],
 Dallas: [
  { id: 'dal-2026-06-10-3', ask: 'Turn down a plan to repair City Hall?', background: 'City Hall, designed by I.M. Pei, needs major work. Staff drew up a plan to repair it in phases. A yes vote was a vote against the repairs.', money: 'Estimates for the repairs ran from $532 million to $611 million.', pro: 'Mayor Johnson said moving would cost less than renovating.', con: 'Members who voted no said the repair estimates were too high and council needed more information first.' },
  { id: 'dal-2026-08-12-5', ask: 'Apply for a Justice Department policing grant?', background: 'The Model Cities Initiative pays cities to reduce violent crime. Applying would not commit Dallas to taking the money.', money: 'Applying was free.', pro: 'It could bring in money to fight violent crime.', con: 'It could tie police more closely to immigration enforcement.' },
  { id: 'dal-2026-09-16-4', ask: 'Pass the 2027 budget?', background: 'The city was short on money. This budget adds to police and fire, trims some other services, and puts back some library money.', money: 'About $6 billion.', pro: 'It balances a lot of competing needs.', con: 'It shortchanges animal services, eviction help and City Hall repairs.' },
  { id: 'dal-2025-10-08-28', ask: 'Let city staff approve bigger contracts on their own?', background: 'Council used to vote on contracts over $100,000. This raised the limit to $300,000, and to $500,000 for building design and construction.', money: 'It has no direct cost.', pro: 'Ten members voted yes. The minutes do not record their reasons.', con: 'Five members voted no, including Mayor Johnson. The minutes do not record their reasons.' },
  { id: 'dal-2026-03-25-53', ask: 'Help pay for a Dallas Wings facility?', background: 'The city’s pro women’s basketball team would build it on city parkland. The team has to show it can pay its share, and pay the city back if it doesn’t finish.', money: 'Up to $54.5 million from the city.', pro: '13 members voted yes. The minutes do not record their reasons.', con: 'Two members voted no. The minutes do not record their reasons.' },
 ],
 'Corpus Christi': [
  { id: 'cc-2026-09-01-desal78', ask: 'Sign a contract for a desalination plant?', background: 'The Inner Harbor plant would turn bay water into drinking water. The contract would have taken the design to 60% and built a small test plant.', money: 'Up to $78.6 million, from a state water loan.', pro: 'Three members voted yes. The minutes do not record their reasons.', con: 'Five members voted no. The minutes do not record their reasons.' },
  { id: 'cc-2026-12-15-evangelinepay', ask: 'Pay $113 million for groundwater before the permits are done?', background: 'The city agreed in 2025 to buy the rights to pump groundwater in San Patricio County. This would pay about two-thirds of the price before the drilling permits are approved.', money: '$112,994,467 when the sale closes.', pro: 'Five members voted yes. The coverage used here does not give their reasons.', con: 'Barrera said it went against the results of the December runoff. Mayor Guajardo later said it was risky for water customers.' },
  { id: 'cc-2026-08-11-fairwater', ask: 'Let voters decide whether big industrial users should pay drought charges?', background: 'Large water users could pay a fee to skip extra charges during a drought. Residents gathered signatures to end that. Staff’s other option was to say state law kept it off the ballot.', money: 'It had no direct cost listed.', pro: 'Six members voted yes. The minutes do not record their reasons.', con: 'Two members voted no. The minutes do not record their reasons.' },
  { id: 'cc-2025-09-09-streetfee', ask: 'Bring back a monthly street repair fee?', background: 'It would have gone on utility bills starting in January 2026, to pay for street maintenance.', money: 'The minutes do not list the amount.', pro: 'Four members voted yes. The minutes do not record their reasons.', con: 'Five members voted no. The minutes do not record their reasons.' },
  { id: 'cc-2026-07-21-datacenters', ask: 'Have staff write rules for data centers?', background: 'The rules would cover where they can go, how far back they must sit and what agreements they need. Three members had first asked for a ban in every zone.', money: 'It had no direct cost.', pro: 'Seven members voted yes. The minutes do not record their reasons.', con: 'Barrera voted no and Campos abstained. The minutes do not record their reasons.' },
 ],
 Laredo: [
  { id: 'lar-2025-02-11-bond', ask: 'Put a $417 million bond package on the ballot?', background: 'A bond is borrowed money, paid back over years with property taxes. This one was for police, fire, health, streets and senior housing. A yes vote let voters decide.', money: 'Up to $417 million in borrowing, if voters agreed.', pro: 'Eight people voted yes. The record does not give their reasons.', con: 'One person voted no. The record does not give the reason.' },
  { id: 'lar-2025-10-27-mural', ask: 'Follow the state’s order to remove a street mural?', background: 'The mural said “Defund the Wall.” It was painted in 2020 on the street outside the federal courthouse. The state had ordered political messages off roads.', money: 'The state warned the city could lose up to $1.6 billion in road money.', pro: 'Mayor Treviño said the city could not risk the road money.', con: 'Some residents asked the city to keep the mural.' },
  { id: 'lar-2026-02-02-bar2', ask: 'Let cigar lounges serve alcohol?', background: 'City rules ban smoking anywhere that serves alcohol. This makes an exception for places that sell only cigars.', money: 'It had no direct cost listed.', pro: 'Six people voted yes. The record does not give their reasons.', con: 'Three people voted no. The record does not give their reasons.' },
  { id: 'lar-2026-06-15-toll2', ask: 'Raise tolls on the international bridges?', background: 'Tolls go up each January from 2027 to 2029. Car tolls had not changed since 2013, or truck tolls since 2017.', money: 'By 2029, $2.75 per axle for cars and $6.25 for trucks, up from $1.75 and $4.75.', pro: 'The city says it pays for bridge repairs, upgrades and higher costs.', con: 'Mayor Treviño pointed to uncertainty over the trade deal with Mexico and Canada.' },
  { id: 'lar-2026-10-05-legacy', ask: 'Ask the new water project to open up to more landowners?', background: 'Laredo gets all its water from the Rio Grande and wants a second source. Legacy Water Corporation is planning a groundwater project.', money: 'The goal is a lower price for water. No amount was listed.', pro: 'More sellers could mean more competition and a better price.', con: 'Two people voted no. The record does not give their reasons.' },
 ],
 'El Paso': [
  { id: 'ep-2026-06-09-meta', ask: 'Try to end the Meta data center deal?', background: 'Meta is building a data center in Northeast El Paso. In 2023, the city gave it a tax incentive deal. This would have started talks to end it.', money: 'The city’s outside lawyer warned that ending it could cost up to $800 million.', pro: 'The data center could strain the water supply and hurt air quality.', con: 'Breaking a signed deal could put taxpayers on the hook in court.' },
  { id: 'ep-2025-08-19-casitas', ask: 'Drop a plan to make backyard casitas easier to build?', background: 'The plan would have allowed small backyard homes on any single-family lot, and ended a rule that the owner live there.', money: 'It had no direct cost.', pro: 'Residents worried about traffic, parking and outside investors.', con: 'The city is short on homes, and casitas would add more.' },
  { id: 'ep-2026-04-28-flock', ask: 'Apply for state grants for license plate cameras?', background: 'The cameras read the license plates of passing cars. One of the grants is for fighting vehicle theft.', money: 'One grant was for $693,334, and the city would add $138,666.', pro: 'Five members voted yes. The minutes do not record their reasons.', con: 'Three members voted no. The minutes do not record their reasons.' },
  { id: 'ep-2025-12-01-gas', ask: 'Settle the Texas Gas Service rate case?', background: 'The company wanted to raise rates 27%. The settlement would have held it to about 10%. Saying no left it up to the state.', money: 'About $3 more a month for a typical customer.', pro: 'It would lock in a much smaller increase.', con: 'Mayor Johnson said rates should not go up at all and the city could do better.' },
  { id: 'ep-2026-08-18-budget27', ask: 'Pass the 2027 budget?', background: 'It is about $6.5 million smaller than the city manager’s version, and it comes with a higher property tax rate.', money: '$658.6 million for daily operations, and about $105 more a year in taxes on an average home.', pro: 'It pays for police, fire and streets, and trims the first proposal.', con: 'It raises taxes, and it includes 15% raises for council members.' },
 ],
 'Fort Worth': [
  { id: 'fw-2026-09-15-taxrate27', ask: 'Raise the property tax rate?', background: 'The rate would go from 67 cents to 70.565 cents for every $100 a property is worth. Home values had dropped, so the average homeowner’s bill was expected to go down about $8 anyway.', money: 'It pays for part of a $4.35 billion budget.', pro: 'Seven members voted yes. The minutes do not record their reasons.', con: 'One member said the people he heard from did not support it.' },
  { id: 'fw-2025-08-05-dei', ask: 'Suspend the city’s diversity programs?', background: 'The federal government said cities had to end programs based on race or sex to keep getting federal money.', money: 'City leaders said $277 million in grants was at risk.', pro: 'It protects money for basic services that a million residents use.', con: 'It gives in to federal pressure. The city could sue or raise taxes instead.' },
  { id: 'fw-2024-12-10-mercy', ask: 'Allow a shelter at Mercy Culture Church?', background: 'The church wanted to build a shelter for people who survived human trafficking. Many neighbors in Oakhurst were against it, and so was the zoning commission.', money: 'No city money was part of this vote.', pro: 'The plan fits the rules, and saying no could mean an expensive lawsuit.', con: 'The neighbors’ worries about the site were fair.' },
  { id: 'fw-2026-08-25-blackmountain', ask: 'Approve a new plan for the Black Mountain data center?', background: 'Earlier votes already allowed a data center on the land. This plan covers 187 acres and four buildings, at least 300 feet from homes.', money: 'No city money was part of this vote.', pro: 'The project was already far along, so the goal should be a plan that disturbs its neighbors the least.', con: 'Four members voted no. The minutes do not record their reasons.' },
  { id: 'fw-2025-10-21-westside', ask: 'Rename part of White Settlement Road?', background: 'A developer asked to rename about a mile of the road Westside Drive. A large development is planned there.', money: 'About $26,000 for signs. The developer agreed to pay.', pro: 'New developments often come with new names. One member said politics had nothing to do with it.', con: 'Two members voted no. The minutes do not record their reasons.' },
 ],
 McAllen: [
  { id: 'mc-2025-02-10-taxcredits', ask: 'Back three affordable housing projects?', background: 'The builders were asking the state for tax credits, which help pay for affordable housing. City support helps an application.', money: 'No city money was set aside in this vote.', pro: 'Four members voted yes. The minutes do not record their reasons.', con: 'One member voted no. The minutes do not record the reason.' },
  { id: 'mc-2024-09-09-buddyowens', ask: 'Allow light business and homes on Buddy Owens Boulevard?', background: 'The owner had asked for heavier business zoning. This was a compromise. The planning board had recommended something else, so it needed six of seven votes.', money: 'No city money was involved.', pro: 'It put homes at the back and smaller businesses at the front.', con: 'It went against the planning board. The minutes do not record members’ reasons.' },
  { id: 'mc-2024-09-23-shelter', ask: 'Start talks with an Ohio firm to design a new animal shelter?', background: 'Shelter Planners of America scored highest of the firms that applied. Two McAllen and Austin firms were a few points behind.', money: 'No price was set in this vote.', pro: 'The firm scored the highest.', con: 'Three members voted no. The minutes do not record their reasons.' },
  { id: 'mc-2026-07-13-savannah', ask: 'Let a bar open near a school?', background: 'City rules keep alcohol sellers at least 300 feet from schools and day cares. The owner of a place on Savannah Avenue asked for an exception.', money: 'No city money was involved.', pro: 'City staff recommended allowing it.', con: 'It is closer to a school than the rules allow. The minutes do not record the reason for the one no vote.' },
  { id: 'mc-2026-02-23-downtown', ask: 'Rezone downtown under a new city code?', background: 'McAllen has a new development code. This moved dozens of downtown blocks from several older kinds of zoning into one “city core” district.', money: 'No cost figure is on file.', pro: 'The planning board had recommended it. The minutes do not record members’ reasons.', con: 'One member wanted to hold a workshop on it first.' },
 ],
 Brownsville: [
  { id: 'bv-2024-08-20-busfare', ask: 'Raise city bus fares?', background: 'Fares on Brownsville Metro had not gone up in more than 20 years.', money: 'Riders pay more. The city’s total was not in the minutes.', pro: 'The cost of running the buses keeps going up.', con: 'It is hard on the people who ride the bus.' },
  { id: 'bv-2024-08-20-campaign', ask: 'Limit campaign money in city races?', background: 'The rules include limits on donations to people running for the city commission.', money: 'No cost figure is on file.', pro: 'Five members voted yes. The minutes do not record their reasons.', con: 'Limits could make it harder for new people to run.' },
  { id: 'bv-2026-01-20-speech2', ask: 'Set new rules for speaking at city meetings?', background: 'The rules cover what people can talk about and for how long. They also ban moments of silence during comment time.', money: 'No cost figure is on file.', pro: 'It keeps meetings in order, and people have other ways to reach commissioners.', con: 'It could limit people’s ability to speak freely.' },
  { id: 'bv-2026-03-17-neale2', ask: 'Pay to move the Neale House?', background: 'The house may be older than the city itself. The same contract had failed on a tie a month earlier.', money: '$404,256.59 for the move alone.', pro: 'It has already been delayed a long time, and waiting costs more.', con: 'The city did not know the full cost yet, or have a final deal on who would run the house.' },
  { id: 'bv-2026-11-17-carlton', ask: 'Allow duplexes on two Carlton Drive lots?', background: 'The change would allow two duplexes on each lot. Neighbors raised concerns about flooding.', money: 'No city money was involved.', pro: 'Four members voted yes. The draft minutes do not record their reasons.', con: 'The roads and drainage are not ready for it.' },
 ],
 Midland: [
  { id: 'mi-2025-08-26-misd', ask: 'Help pay for roads and drainage at two new high schools?', background: 'Midland ISD was building two high school campuses. The city was asked to help pay for public improvements around them. City staff said the school district, as the developer, would be responsible if the city said no.', money: 'Up to about $18.1 million from the city.', pro: 'The city is growing, and roads and drainage around the campuses have to be ready.', con: 'The cost belonged in the school bond, and paying it now sets a precedent.' },
  { id: 'mi-2026-01-27-drainage', ask: 'Raise the monthly drainage fee?', background: 'Staff said roads and storm drains badly need work. Part of the new money would go toward the high school project.', money: 'The lowest home rate goes from $1.20 to $2.94 a month. The highest goes from $3.40 to $8.33.', pro: 'Neglect is catching up with the city, and this money can only be used for drainage.', con: 'It adds a hardship for taxpayers, and some of it pays for the school agreement.' },
  { id: 'mi-2025-04-22-cinergy', ask: 'Offer Cinergy a deal to reopen a vacant building?', background: 'Cinergy would expand an empty building on Loop 250 into a second Midland entertainment center.', money: 'Money goes back to the company only if it meets set goals. The minutes do not give an amount.', pro: 'It reuses a vacant building with no up-front risk to the city.', con: 'Two members voted no. The minutes do not record their reasons.' },
  { id: 'mi-2025-08-12-mdc', ask: 'Approve the development corporation’s budget?', background: 'The city created the Midland Development Corporation to bring in jobs. Council had put this vote off three weeks earlier.', money: 'The minutes do not give the total.', pro: 'Staff said its commitments are paid out over a decade and covered by expected income.', con: 'Some wanted to vote on each item, not the whole budget, and had concerns about the downtown hotel deal.' },
  { id: 'mi-2026-10-13-drilling', ask: 'Let companies drill 12 more wells inside the city?', background: 'The wells are near Loop 250. Council also approved a road repair agreement with one of the companies.', money: 'No cost figure is on file.', pro: 'Six members voted yes. The minutes do not record their reasons.', con: 'Two residents spoke against it. The minutes do not give details.' },
 ],
 Lubbock: [
  { id: 'lub-2026-09-22-pausestart', ask: 'Start the process for a 90-day pause on big data centers?', background: 'State law requires a few steps before a city can stop taking new requests for rezoning, permits and annexation. This told the city manager to start them. It didn’t start the pause itself.', money: 'It had no direct cost listed.', pro: 'Five members voted yes. The minutes do not record their reasons.', con: 'Two members voted no. The minutes do not record their reasons.' },
  { id: 'lub-2025-08-18-impactfees', ask: 'Stop charging builders a fee for roads?', background: 'The city charged builders an impact fee to help pay for roads that new buildings need. This set the fee at zero everywhere in the city.', money: 'The minutes do not say how much the fee brought in.', pro: 'Five members voted yes. The minutes do not record their reasons.', con: 'Two members voted no. The minutes do not record their reasons.' },
  { id: 'lub-2026-02-24-frankford', ask: 'Allow heavy commercial use on 35.5 acres off Frankford?', background: 'The land at 14612 Frankford Avenue was zoned for single-family homes. Starlight Development asked for the change. Eight people spoke against it at the first hearing.', money: 'It had no direct cost to the city listed.', pro: 'Four members voted yes. The minutes do not record their reasons.', con: 'Three members voted no. The minutes do not record their reasons.' },
  { id: 'lub-2025-12-02-dogs', ask: 'Pass new rules for dangerous dogs?', background: 'Dangerous dogs would get their own section of the city code. Council added a muzzle rule before this vote.', money: 'It had no direct cost listed.', pro: 'Four members voted yes. The minutes do not record their reasons.', con: 'Three members voted no. The minutes do not record their reasons.' },
  { id: 'lub-2025-10-14-contracts75', ask: 'Let the city manager sign contracts up to $75,000 without a vote?', background: 'It covers routine contracts. The item had asked for $100,000.', money: 'Any one contract could be up to $75,000.', pro: 'Four members voted yes. The minutes do not record their reasons.', con: 'Three members voted no. The minutes do not record their reasons.' },
 ],
 Odessa: [
  { id: 'od-2025-09-23-tax', ask: 'Set the property tax rate at 47.07 cents?', background: 'The rate is per $100 of property value and pays for city services and debt in 2025-26.', money: 'About $471 a year on $100,000 of taxable value.', pro: 'Costs are rising, small increases are easier to manage, and raises help the city keep staff.', con: 'The city was earning interest on its savings, and higher taxes are hard on teachers and others.' },
  { id: 'od-2026-10-13-rates', ask: 'Raise water, sewer and trash rates?', background: 'Seniors and people with disabilities who have small meters would pay no increase.', money: 'Staff proposed 3%.', pro: 'Steady small increases keep up with the cost of the system.', con: 'People and industries that use the most water should pay more of it.' },
  { id: 'od-2025-06-24-triplex', ask: 'Allow 33 triplex homes at Clements and Dixie?', background: 'It passed 6–1 two weeks earlier. Because enough nearby owners objected, the final vote needed six of seven.', money: 'The owner put the project at $5 million, with no city money.', pro: 'Odessa needs more housing, and the land had never been built on.', con: 'Neighbors worried about parking and wanted single-family homes.' },
  { id: 'od-2025-04-08-minerals', ask: 'Ask companies for offers to drill for oil and gas the city owns?', background: 'The city owns the rights underground. A lawyer for the city said the area runs under homes and that rules protect the water supply.', money: 'It could bring in money. No figure is on file.', pro: 'It is a possible source of more money for the city.', con: 'A lot of the area is under neighborhoods.' },
  { id: 'od-2026-02-24-workforce', ask: 'Allow workforce housing on East Pearl Street?', background: 'The permit lasts two years and can be extended. Staff said it would allow 21 units.', money: 'No cost figure is on file.', pro: 'Staff said it met the city’s rules, and a two-year limit lets council check back.', con: 'One member voted no, after asking for a wider talk about zoning and short-term rentals.' },
 ],
 Austin: [
  { id: 'au-2026-08-04-bond', ask: 'Get a parks and libraries bond ready for the November ballot?', background: 'City financial staff had suggested waiting until 2028, because the city had not yet spent 90% of the money from earlier bonds. Voters would have the final say.', money: 'Two measures totaling $295 million. A bond is borrowed money, repaid through property taxes.', pro: 'Parks need the money, and East Austin is especially short of libraries.', con: 'Residents are already carrying enough cost, and waiting would protect the public’s trust.' },
  { id: 'au-2026-08-12-911', ask: 'Create an office to take 911 calls out of the police department?', background: 'The police, fire and emergency medical chiefs objected. A consultant’s early findings in July favored keeping 911 with the police. The full report was not finished yet.', money: 'About $1.4 million to start the office.', pro: 'Emergency communications need to change, and this is a first step.', con: 'Council should see the full report first. The current system could be improved instead.' },
  { id: 'au-2026-07-23-dogshead', ask: 'Create a special tax zone for the Dog’s Head development?', background: 'Dog’s Head is about 2,600 acres in Southeast Austin. In a tax zone, growth in tax revenue pays for projects inside its borders.', money: 'Future growth in taxes from the area. No fixed total is on file here.', pro: 'It could transform the city.', con: 'Growth is welcome, but the city bargained from a weak position.' },
  { id: 'au-2026-08-12-reserves', ask: 'Use reserve money to avoid cutting library contracts?', background: 'Reserves are the city’s savings. Another member had proposed the cut to library contracts.', money: '$326,321.', pro: 'No supporter’s reason is on file. The library contracts would keep their funding.', con: 'It spends one-time money on a cost that comes back every year.' },
  { id: 'au-2026-08-12-budget', ask: 'Adopt the 2026-27 budget?', background: 'Council voted on the whole budget after changing parts of it the same day. The property tax rate was a separate vote.', money: 'A $6.6 billion budget. About $286 more a year in taxes and fees for the typical homeowner.', pro: 'It was imperfect, but it protected services residents rely on.', con: 'Voters are squeezed, and the budget did not accomplish its goals.' },
 ],
}
const SAY = { yes: 'yes', no: 'no', unsure: 'not sure' }

export default function Quiz() {
  const [city, setCity] = useState<City>('San Antonio')
  const questions = QUESTIONS[city].map((q) => ({ ...q, vote: data.votes.find((v) => v.id === q.id) as Vote }))
  const members = membersOf(city)
  const [picks, setPicks] = useState<Pick[]>([])
  const [at, setAt] = useState(0)
  const [shared, setShared] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const started = useRef(false)
  useEffect(() => { if (started.current) heading.current?.focus(); started.current = true }, [at])

  const { city: home } = usePlace()
  useEffect(() => { const at0 = CITIES.find((c) => window.location.hash === `#${slug(c)}`); if (at0) setCity(at0); else if (home && at === 0 && !picks.length) setCity(home) }, [home]) // eslint-disable-line react-hooks/exhaustive-deps
  const start = (c: City) => { setCity(c); setPicks([]); setAt(0); setShared(false); window.history.replaceState(null, '', `#${slug(c)}`) }
  const other = CITIES[(CITIES.indexOf(city) + 1) % CITIES.length]

  const done = at === questions.length
  const q = questions[Math.min(at, questions.length - 1)]
  const mine = picks[at]
  const names = (side: string) => members.filter((m) => seatVote(q.vote, m.id) === side).map((m) => standIn(q.vote, m.id)?.name ?? called(m.id)).join(', ') || 'No one'
  const answered = questions.map((x, i) => ({ x, pick: picks[i] })).filter((a) => a.pick && a.pick !== 'unsure')
  const share = async () => {
    const text = `Five real ${city} council votes. What would you have done?`
    const url = `${window.location.origin}/quiz#${slug(city)}`
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); setShared(true) } } catch { /* closed without sharing */ }
  }

  return (
    <Layout title="Quiz: how would you vote?" path="/quiz" image="/share-quiz.png" className="quiz" description="Five real council votes from your city. Read both sides, cast your vote, then see what council did.">
      {at === 0 && !mine && (
        <CitySwitch city={city} onPick={start} />
      )}
      {!done ? (
        <>
          <p className="step">{city} quiz. Vote {at + 1} of {questions.length}</p>
          <h1 ref={heading} tabIndex={-1}>{q.ask}</h1>
          {!mine ? (
            <>
              <p>{q.background}</p>
              <p><strong>The money.</strong> {q.money}</p>
              <div className="both"><div><h2>For</h2><p>{q.pro}</p></div><div><h2>Against</h2><p>{q.con}</p></div></div>
              <div className="answers three">
                <button className="yes" onClick={() => setPicks([...picks, 'yes'])}>Yes</button>
                <button className="no" onClick={() => setPicks([...picks, 'no'])}>No</button>
                <button className="unsure" onClick={() => setPicks([...picks, 'unsure'])}>Not sure</button>
              </div>
            </>
          ) : (
            <>
              <div className="answer" aria-live="polite">
                <p>You said <strong>{SAY[mine]}</strong>. Council: {result(q.vote).toLowerCase()}.</p>
                <p>{q.vote.outcome}</p>
                <h2>Voted yes</h2><p>{names('yes')}</p>
                <h2>Voted no</h2><p>{names('no')}</p>
                {q.vote.tally.abstain > 0 && <><h2>Abstained</h2><p>{names('abstain')}</p></>}
                {members.some((m) => q.vote.votes[m.id] === 'recused') && <><h2>Recused</h2><p>{members.filter((m) => q.vote.votes[m.id] === 'recused').map((m) => called(m.id)).join(', ')}</p></>}
                {(['yes', 'no'] as const).some((s) => members.filter((m) => seatVote(q.vote, m.id) === s).length < q.vote.tally[s]) && <p className="note">The record does not name everyone in the count.</p>}
                <p><Link href={`/decisions/${q.id}`}>See this vote</Link></p>
                <Sources items={q.vote.sources} />
              </div>
              <div className="answers"><button className="next" onClick={() => setAt(at + 1)}>{at === questions.length - 1 ? 'See all five' : 'Next vote'}</button></div>
            </>
          )}
        </>
      ) : (
        <>
          <h1 ref={heading} tabIndex={-1}>How your answers compare</h1>
          {answered.length > 0 ? (
            <>
              <p>You took a side on {answered.length} of {questions.length}. Members are in district order. Votes a member missed, abstained on or was recused from are left out.</p>
              <ul className="tally">
                {members.map((m) => <li key={m.id}><span>{fullName(m)}</span><span>same on {answered.filter((a) => a.x.vote.votes[m.id] === a.pick).length} of {answered.filter((a) => ['yes', 'no'].includes(a.x.vote.votes[m.id])).length}</span></li>)}
              </ul>
            </>
          ) : <p>You weren’t sure on any of them, so there is nothing to compare. </p>}
          <p><strong>What this can’t tell you.</strong> Five votes say very little about who represents you well. This is not a voting guide.</p>
          <p><Link href={councilPath(city)}>Find your own district’s record</Link></p>
          <div className="answers">
            <button className="next" onClick={share}>{shared ? 'Link copied' : 'Share this quiz'}</button>
            <button className="unsure" onClick={() => start(other)}>Try {other}</button>
            <button className="unsure" onClick={() => start(city)}>Start over</button>
          </div>
        </>
      )}
      <p className="note">Your answers stay on this page. They are not saved or sent anywhere, and sharing does not include them.</p>
    </Layout>
  )
}
