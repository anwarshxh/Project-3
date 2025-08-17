import { Component } from '@angular/core';
import { Card } from "./card/card";

@Component({
  selector: 'app-districts',
  imports: [Card],
  templateUrl: './districts.html',
  styleUrl: './districts.css'
})
export class Districts {
districts = [
  {
    id: 1,
    title: 'Thiruvananthapuram',
    img: 'https://gaviya.com/wp-content/uploads/2024/07/Thiruvananthapuram-one-day-City-Tour.jpg',
    disc: 'Thiruvananthapuram, the capital city of Kerala, is known for its rich cultural heritage, historic landmarks, and beautiful beaches.'
  },
  {
    id: 2,
    title: 'Kollam',
    img: 'https://vardhmanvacations.com/blog/wp-content/uploads/2024/09/jatayu-earth-center-kollam-1024x646.jpg',
    disc: 'Kollam is a coastal city known for its cashew industry, backwaters, and the scenic Ashtamudi Lake. It has rich traditions in trade and maritime history.'
  },
  {
    id: 3,
    title: 'Pathanamthitta',
    img: 'https://img.traveltriangle.com/blog/wp-content/uploads/2024/06/og-Copy101.jpg',
    disc: 'Famous for Sabarimala temple, Pathanamthitta is known for pilgrimage, lush greenery, rivers, and its peaceful atmosphere in the lap of nature.'
  },
  {
    id: 4,
    title: 'Alappuzha',
    img: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Alappuzha_Boat_Beauty_W.jpg',
    disc: 'Known as the Venice of the East, Alappuzha is famous for its houseboat cruises, serene backwaters, and the annual Nehru Trophy Boat Race.'
  },
  {
    id: 5,
    title: 'Kottayam',
    img: 'https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Fmobile%2Fkottayam-keralas-hub-of-letters-lakes-and-latex-1715778292_c7ed13c60614a0dd3f74.webp&w=1920&q=75',
    disc: 'Kottayam is famous for its literacy, rubber plantations, and publishing houses. It is also the gateway to the scenic backwaters and hill stations.'
  },
  {
    id: 6,
    title: 'Idukki',
    img: 'https://static.theprint.in/wp-content/uploads/2018/08/2018_8img10_Aug_2018_PTI8_10_2018_000227B-e1534139417729.jpg',
    disc: 'A high-range district, Idukki is famous for its hills, forests, and dams. The Idukki Arch Dam and Munnar hill station attract many tourists.'
  },
  {
    id: 7,
    title: 'Ernakulam',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcriYaONbHr6Lbt-1Jox7l2Sj1UqHqnNnOhw&s',
    disc: 'Ernakulam is Kerala’s commercial hub and home to the port city of Kochi. It blends modernity with colonial heritage, backwaters, and trade.'
  },
  {
    id: 8,
    title: 'Thrissur',
    img: 'https://www.authenticindiatours.com/app/uploads/2022/06/Thrissur-Pooram-1400x550-c-default.jpg',
    disc: 'Thrissur, known as Kerala’s cultural capital, hosts the famous Thrissur Pooram festival. It is known for temples, art, literature, and spiritual legacy.'
  },
  {
    id: 9,
    title: 'Palakkad',
    img: 'https://www.travelhippies.in/wp-content/uploads/2019/11/Places-to-visit-in-Palakkad.jpg',
    disc: 'Palakkad is known for its vast paddy fields, Palakkad Fort, and mountain passes. It serves as the gateway to Kerala from Tamil Nadu side.'
  },
  {
    id: 10,
    title: 'Malappuram',
    img: 'https://content.jdmagicbox.com/comp/malappuram/v9/9999px483.x483.181113162630.t7v9/catalogue/madin-grand-masjid-melmuri-malappuram-mosques-65sz74vbfl.jpg',
    disc: 'Malappuram is a scenic district with rich cultural traditions, Islamic heritage, and beautiful landscapes including hills, rivers, and temples.'
  },
  {
    id: 11,
    title: 'Kozhikode',
    img: 'https://i.ytimg.com/vi/2p0-joeqhVo/maxresdefault.jpg',
    disc: 'Kozhikode is famous for its beaches, history as a spice trade center, and delicious cuisine.'
  },
  {
    id: 12,
    title: 'Wayanad',
    img: 'https://s3.india.com/wp-content/uploads/2024/06/10-Must-Do-Activities-in-Wayanad.jpg?impolicy=Medium_Widthonly&w=350&h=263',
    disc: 'Wayanad is a green paradise known for its hills, waterfalls, and wildlife sanctuaries.'
  },
  {
    id: 13,
    title: 'Kannur',
    img: 'https://s3.india.com/wp-content/uploads/2024/08/must-do-activites-in-kannur.jpg?impolicy=Medium_Widthonly&w=330',
    disc: 'Kannur is known for its beaches, Theyyam performances, and handloom industries.'
  },
  {
    id: 14,
    title: 'Kasaragod',
    img: 'https://www.keralatourism.org/ktadmin/img/pages/share/kasaragod-a-saga-of-forts-folklores-and-festivals-1736234732_7945e8a3ce2a15c96cdf.jpg',
    disc: 'Kasaragod is famous for Bekal Fort, backwaters, and its cultural blend of Kerala and Karnataka traditions.'
  }
]


}
