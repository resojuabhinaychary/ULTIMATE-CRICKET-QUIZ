import { Question } from '../types';

export const CRICKET_QUESTIONS: Question[] = [
  // Easy Questions
  {
    id: 1,
    question: "Which country won the first ever Cricket World Cup in 1975?",
    options: ["India", "Australia", "West Indies", "England"],
    correctAnswer: "West Indies",
    difficulty: "Easy",
    fact: "The West Indies defeated Australia by 17 runs in the final at Lord's."
  },
  {
    id: 2,
    question: "What is the maximum number of overs a bowler can bowl in a standard T20 match?",
    options: ["2", "4", "5", "10"],
    correctAnswer: "4",
    difficulty: "Easy",
    fact: "In a 20-over T20 match, each bowler is limited to a maximum of 4 overs."
  },
  {
    id: 3,
    question: "Who is known as the 'Master Blaster' of cricket?",
    options: ["Virat Kohli", "Viv Richards", "Sachin Tendulkar", "Brian Lara"],
    correctAnswer: "Sachin Tendulkar",
    difficulty: "Easy",
    fact: "Sachin Tendulkar is the only player to have scored one hundred international centuries."
  },
  {
    id: 4,
    question: "How many players are there on a cricket team on the field?",
    options: ["9", "10", "11", "12"],
    correctAnswer: "11",
    difficulty: "Easy",
    fact: "A standard cricket team consists of 11 players."
  },
  {
    id: 5,
    question: "Which Indian player smashed 6 sixes in an over during the 2007 T20 World Cup?",
    options: ["MS Dhoni", "Yuvraj Singh", "Suresh Raina", "Rohit Sharma"],
    correctAnswer: "Yuvraj Singh",
    difficulty: "Easy",
    fact: "Yuvraj Singh hit Stuart Broad for six sixes in an over in Durban."
  },

  // Medium Questions
  {
    id: 6,
    question: "Who holds the record for the highest individual score in a Test match?",
    options: ["Sachin Tendulkar", "Brian Lara", "Virender Sehwag", "Chris Gayle"],
    correctAnswer: "Brian Lara",
    difficulty: "Medium",
    fact: "Brian Lara scored 400 not out against England in 2004."
  },
  {
    id: 7,
    question: "Which IPL team has won the most titles as of 2024?",
    options: ["CSK", "MI", "KKR", "Both CSK and MI"],
    correctAnswer: "Both CSK and MI",
    difficulty: "Medium",
    fact: "Both Chennai Super Kings and Mumbai Indians have won 5 IPL titles each."
  },
  {
    id: 8,
    question: "In which year did India win its second ODI World Cup?",
    options: ["2007", "2011", "2015", "1983"],
    correctAnswer: "2011",
    difficulty: "Medium",
    fact: "India defeated Sri Lanka in the final at Wankhede Stadium, Mumbai."
  },
  {
    id: 9,
    question: "What does LBW stand for in cricket?",
    options: ["Leg Before Wicket", "Low Ball Wait", "Long Boundary Walk", "Leg Beyond Width"],
    correctAnswer: "Leg Before Wicket",
    difficulty: "Medium",
    fact: "LBW is one of the ways a batsman can be dismissed."
  },
  {
    id: 10,
    question: "Who was the captain of the 1983 World Cup-winning Indian team?",
    options: ["Sunil Gavaskar", "Kapil Dev", "Ravi Shastri", "Dilip Vengsarkar"],
    correctAnswer: "Kapil Dev",
    difficulty: "Medium",
    fact: "Kapil Dev led India to its first-ever World Cup victory by defeating the West Indies."
  },

  // Hard Questions
  {
    id: 11,
    question: "Who was the first cricketer to be given out by a Third Umpire?",
    options: ["Sachin Tendulkar", "Shane Warne", "Jonty Rhodes", "Ricky Ponting"],
    correctAnswer: "Sachin Tendulkar",
    difficulty: "Hard",
    fact: "In 1992, during a Test match against South Africa, Sachin was run out and referred to the TV umpire."
  },
  {
    id: 12,
    question: "Which bowler has taken the most wickets in Test cricket history?",
    options: ["Shane Warne", "Anil Kumble", "Muttiah Muralitharan", "James Anderson"],
    correctAnswer: "Muttiah Muralitharan",
    difficulty: "Hard",
    fact: "The Sri Lankan legend has a staggering 800 wickets in Test cricket."
  },
  {
    id: 13,
    question: "Who is the only player to score two triple centuries in Test cricket for India?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "Virat Kohli", "Karun Nair"],
    correctAnswer: "Virender Sehwag",
    difficulty: "Hard",
    fact: "Sehwag scored 309 against Pakistan and 319 against South Africa."
  },
  {
    id: 14,
    question: "What is the length of a cricket pitch in yards?",
    options: ["20 yards", "22 yards", "24 yards", "25 yards"],
    correctAnswer: "22 yards",
    difficulty: "Hard",
    fact: "A cricket pitch is exactly 22 yards (20.12 meters) long."
  },
  {
    id: 15,
    question: "Which ground is often referred to as the 'Mecca of Cricket'?",
    options: ["Melbourne Cricket Ground", "Eden Gardens", "Lord's", "The Oval"],
    correctAnswer: "Lord's",
    difficulty: "Hard",
    fact: "Lord's Cricket Ground in London is widely known as the home of cricket."
  }
];

export const DID_YOU_KNOW_FACTS = [
  "The first international cricket match was played between the USA and Canada in 1844.",
  "Chris Gayle is the only batsman to hit a six off the first ball of a Test match.",
  "Sir Don Bradman finished his career with a legendary batting average of 99.94.",
  "The highest attendance for a cricket match was over 101,000 at the MCG in Australia.",
  "Sachin Tendulkar once played as a substitute fielder for Pakistan in a practice match!",
  "A white ball is used for night matches because it is easier to see under floodlights."
];
