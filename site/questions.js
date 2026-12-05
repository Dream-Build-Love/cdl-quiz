// Questions for the Driving Safely quiz.
// Source: 2023 Colorado CDL manual (DR 2251), Section 2, which follows the FMCSA model.
//
// To add a question, copy one block below, paste it before the closing ],
// and fill it in. The answer must match one of the choices word for word.
//
// question:     what the student sees
// choices:      the answer buttons (aim for 4)
// answer:       the correct choice, copied exactly
// explanation:  a short reason, in plain words
// section:      the manual section number, such as "2.6.1"

var QUESTIONS = [
  {
    question: "What is the most important reason to inspect your vehicle?",
    choices: [
      "Safety for yourself and for other people on the road",
      "So the trip uses less fuel",
      "So you can skip the written test",
      "To find out how many miles the truck has"
    ],
    answer: "Safety for yourself and for other people on the road",
    explanation: "Safety comes first, for you and for everyone else on the road. A defect you catch in an inspection might otherwise cause a breakdown or a crash. The law also requires inspections, and an inspector can put an unsafe vehicle out of service.",
    section: "2.1.1"
  },
  {
    question: "What is the minimum tread depth the manual calls for?",
    choices: [
      "4/32 inch on front tires and 2/32 inch on the other tires",
      "2/32 inch on every tire",
      "4/32 inch on every tire",
      "6/32 inch on front tires and 4/32 inch on the other tires"
    ],
    answer: "4/32 inch on front tires and 2/32 inch on the other tires",
    explanation: "You need at least 4/32 inch of tread in every major groove on the front tires, and 2/32 inch on the other tires. No fabric should show through the tread or sidewall.",
    section: "2.1.3"
  },
  {
    question: "When you have to back a large vehicle, why does the manual say to back toward the driver's side?",
    choices: [
      "So you can see the rear of the vehicle better",
      "So the trailer tracks straighter",
      "So you do not need mirrors",
      "So other drivers know you are backing"
    ],
    answer: "So you can see the rear of the vehicle better",
    explanation: "Backing is always dangerous because you cannot see everything behind you. Backing toward the driver's side lets you watch the rear by looking out the side window. Backing toward the right side is much harder to see.",
    section: "2.2.4"
  },
  {
    question: "You are stopped on a hill in a manual-transmission truck. How do you start without rolling back?",
    choices: [
      "Partly engage the clutch before you lift your foot off the brake, and use the parking brake until the engine is holding the truck",
      "Take your foot off the brake first, then rev the engine",
      "Shift to neutral and let the truck roll forward",
      "Turn the retarder on, then release the brake"
    ],
    answer: "Partly engage the clutch before you lift your foot off the brake, and use the parking brake until the engine is holding the truck",
    explanation: "Rolling back can hit someone behind you. Partly engage the clutch before you take your right foot off the brake. If you need the parking brake to hold the truck, release it only after the engine is pulling hard enough to keep you from rolling.",
    section: "2.2.1"
  },
  {
    question: "The road is wet, icy, or snow-covered. What should you do with a retarder?",
    choices: [
      "Turn it off. On a slippery road it can make the drive wheels skid",
      "Leave it on so the drive wheels cannot skid",
      "Use it only above 40 mph",
      "Pump it on and off each time you brake"
    ],
    answer: "Turn it off. On a slippery road it can make the drive wheels skid",
    explanation: "A retarder slows the drive wheels when you let off the accelerator. That helps on a dry road, but when those wheels have poor traction it can start a skid. Turn the retarder off whenever the road is wet, icy, or snow-covered.",
    section: "2.3.4"
  },
  {
    question: "How far ahead does the manual say most good drivers look?",
    choices: [
      "At least 12 to 15 seconds ahead",
      "2 to 4 seconds ahead",
      "About 30 seconds ahead",
      "Only as far as the vehicle directly in front"
    ],
    answer: "At least 12 to 15 seconds ahead",
    explanation: "Most good drivers look at least 12 to 15 seconds ahead. At city speeds that is about one block. At highway speeds it is about a quarter of a mile. Keep scanning closer traffic too. Shift your attention between near and far.",
    section: "2.4.1"
  },
  {
    question: "How do things look in a convex (curved) mirror?",
    choices: [
      "Smaller and farther away than they really are",
      "Larger and closer than they really are",
      "The same size as in a flat mirror",
      "Only the lane directly behind you"
    ],
    answer: "Smaller and farther away than they really are",
    explanation: "A convex mirror shows a wider area than a flat mirror, which helps. Everything in it looks smaller, and farther away, than it really is. Leave extra room when you judge distance in that mirror.",
    section: "2.4.2"
  },
  {
    question: "You have to stop on a one-way or divided highway. Where do you place the warning devices?",
    choices: [
      "10 feet, 100 feet, and 200 feet toward the traffic that is approaching you",
      "50 feet in front of the truck and 50 feet behind it",
      "Only at the rear corners of the vehicle",
      "500 feet behind you, and nowhere else"
    ],
    answer: "10 feet, 100 feet, and 200 feet toward the traffic that is approaching you",
    explanation: "On a one-way or divided highway, traffic is coming from one direction. Place the warning devices 10, 100, and 200 feet toward that traffic. On a two-lane road with traffic both ways, mark the vehicle within 10 feet of a front or rear corner, and place devices 100 feet ahead and 100 feet behind.",
    section: "2.5.2"
  },
  {
    question: "At 55 mph, in good conditions, what is the minimum total stopping distance the manual gives?",
    choices: [
      "About 419 feet",
      "About 216 feet",
      "About 142 feet",
      "About 61 feet"
    ],
    answer: "About 419 feet",
    explanation: "Total stopping distance is perception distance plus reaction distance plus braking distance. At 55 mph the manual figures about 142 feet to recognize the hazard, about 61 feet to react, and about 216 feet of braking on dry pavement with good brakes. Together that is at least 419 feet.",
    section: "2.6.1"
  },
  {
    question: "The road is wet. About how much should you cut your speed?",
    choices: [
      "By about one-third. For example, slow from 55 mph to about 35 mph",
      "By about 5 mph",
      "You do not need to slow down if the truck has ABS",
      "Cut your speed in half on any wet road"
    ],
    answer: "By about one-third. For example, slow from 55 mph to about 35 mph",
    explanation: "Wet roads can double your stopping distance. Reduce speed by about one-third, such as from 55 mph to about 35 mph. Packed snow means cutting speed by half or more. On ice, slow to a crawl and stop driving as soon as you safely can.",
    section: "2.6.2"
  },
  {
    question: "Hydroplaning can begin at speeds as low as what?",
    choices: [
      "30 mph, when there is a lot of water",
      "10 mph",
      "55 mph",
      "70 mph"
    ],
    answer: "30 mph, when there is a lot of water",
    explanation: "Hydroplaning is when the tires ride up on water or slush and lose contact with the road, so you cannot steer or brake well. It can happen at speeds as low as 30 mph if there is a lot of water, and it is more likely with low tire pressure or worn tread. Let off the accelerator and push the clutch in. Do not use the brakes to slow down.",
    section: "2.6.2"
  },
  {
    question: "Which statement about weight and stopping distance matches the manual?",
    choices: [
      "An empty truck can take longer to stop than a loaded one, because it has less traction",
      "An empty truck always stops shorter, because it weighs less",
      "Weight does not change stopping distance",
      "Only ice changes stopping distance, not the load"
    ],
    answer: "An empty truck can take longer to stop than a loaded one, because it has less traction",
    explanation: "Heavy-vehicle brakes, tires, springs, and shocks are built to work best when the vehicle is fully loaded. An empty truck has less traction, so it can need a longer stopping distance than a loaded one.",
    section: "2.6.1"
  },
  {
    question: "You are driving a 30-foot vehicle at 55 mph. How many seconds of space should you leave in front?",
    choices: [
      "4 seconds",
      "3 seconds",
      "6 seconds",
      "7 seconds"
    ],
    answer: "4 seconds",
    explanation: "Under 40 mph, leave at least one second for every 10 feet of vehicle length. Above 40 mph, add one more second. A 30-foot vehicle needs 3 seconds, plus 1 second at 55 mph, which is 4 seconds.",
    section: "2.7.1"
  },
  {
    question: "A car is following you too closely. What should you do?",
    choices: [
      "Open more space in front of you, and do not speed up",
      "Close the gap in front so the car is forced to pass",
      "Speed up until the car drops back",
      "Flash your brake lights so the driver backs off"
    ],
    answer: "Open more space in front of you, and do not speed up",
    explanation: "You cannot control the driver behind you. Give yourself more room in front so you will not have to brake or swerve suddenly, and so the tailgater has room to go around. Do not speed up. It is safer to be tailgated at a lower speed. Do not flash the brake lights to try to scare them off.",
    section: "2.7.2"
  },
  {
    question: "You swing wide to the left before a right turn. What may the driver behind you do?",
    choices: [
      "Think you are turning left and try to pass you on the right",
      "Wait, because a wide swing always means a right turn",
      "Stop, because swinging wide is required by law",
      "Move left with you to give you room"
    ],
    answer: "Think you are turning left and try to pass you on the right",
    explanation: "Do not swing left at the start of a right turn. A driver behind you can read that as a left turn and try to pass on your right. You may hit them as you finish the turn. Turn slowly and keep the rear of the vehicle close to the curb.",
    section: "2.7.6"
  },
  {
    question: "Which night-driving statement matches the manual?",
    choices: [
      "Use high beams when it is safe and legal. Dim them within 500 feet of an oncoming vehicle, and when following within 500 feet",
      "Use low beams whenever you can, so you never blind anyone",
      "High beams are only for driving in fog",
      "Low beams are enough, because they light about 500 feet of road"
    ],
    answer: "Use high beams when it is safe and legal. Dim them within 500 feet of an oncoming vehicle, and when following within 500 feet",
    explanation: "Leaving the low beams on all the time cuts how far you can see. Use high beams when it is safe and legal. Dim them within 500 feet of an oncoming vehicle, and when you are following another vehicle within 500 feet. Low beams light about 250 feet. High beams light about 350 to 500 feet. You must be able to stop inside the distance you can see.",
    section: "2.11.5"
  },
  {
    question: "You feel too drowsy to drive safely. What does the manual say is the only safe cure?",
    choices: [
      "Get off the road and sleep",
      "Open a window and turn the radio up",
      "Drink coffee and keep going",
      "Speed up so you finish the trip sooner"
    ],
    answer: "Get off the road and sleep",
    explanation: "If you are drowsy, the only safe cure is to get off the road and sleep. Coffee or other caffeine may keep you awake for a while, but it will not make you alert. Driving tired puts you and other people at risk.",
    section: "2.11.2"
  },
  {
    question: "You have been driving in very hot weather and the tires are hot. What should you do about the air pressure?",
    choices: [
      "Leave it alone. Letting air out makes the pressure too low after the tires cool",
      "Let air out until the gauge reads normal again",
      "Spray cold water on the tires to cool them fast",
      "Add air while a tire is still too hot to touch"
    ],
    answer: "Leave it alone. Letting air out makes the pressure too low after the tires cool",
    explanation: "Air pressure goes up as tires heat up. That rise is normal. If you let air out, the pressure will be too low once the tires cool. If a tire is too hot to touch, stay stopped until it cools. Otherwise it may blow out or catch fire.",
    section: "2.14.1"
  },
  {
    question: "A front tire blows out while you are driving. What should you do?",
    choices: [
      "Hold the wheel firmly and stay off the brake until the vehicle slows, then brake gently",
      "Brake hard right away so you stop as quickly as possible",
      "Steer for the shoulder while braking hard",
      "Shift to neutral and pump the brakes"
    ],
    answer: "Hold the wheel firmly and stay off the brake until the vehicle slows, then brake gently",
    explanation: "A failed front tire can twist the wheel out of your hands, so keep a firm grip with both hands. Braking while a tire has failed can make you lose control. Unless you are about to hit something, stay off the brake until the vehicle slows down. Then brake gently, pull off the road, and stop.",
    section: "2.17.4"
  },
  {
    question: "You are about to start down a long, steep grade. When should you shift into a low gear?",
    choices: [
      "Before you start down, while your speed is still low",
      "After the truck has sped up, so the engine can catch it",
      "Only if the brakes start to fade",
      "Halfway down the hill"
    ],
    answer: "Before you start down, while your speed is still low",
    explanation: "Shift into a low gear before the grade, while you can still control your speed without riding the brakes. If you wait until speed builds up, you may not be able to get into a lower gear at all, and you lose engine braking. Use a gear lower than the one you would need to climb that same hill. Then brake in short applications: slow about 5 mph under your safe speed, release, and repeat.",
    section: "2.16.2"
  }
];
