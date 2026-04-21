    const seasons = [
      {
        n: 0,  title: "Half as Interesting’s Crime Spree",
        location: "United States",
        start: "Feb 16, 2022", end: "Mar 16, 2022",
        color: "#f4845f",
        image: "images/s0.webp",
        youtube: "https://nebula.tv/haicrimespree",
        orientation: ""
      },
      {
        n: 1,  title: "Connect 4 Across America",
        location: "United States",
        start: "Mar 3, 2022", end: "Mar 5, 2022",
        color: "#f4845f",
        image: "images/s1.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7z1fCZetTI8TPeLlgagF9v",
        orientation: "vertical"
      },
      {
        n: 2,  title: "Circumnavigation",
        location: "Worldwide",
        start: "May 12, 2022", end: "May 17, 2022",
        color: "#b57bee",
        image: "images/s2.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7rGYl6StHarkLlgeZX66oL",
        orientation: "vertical"
      },
      {
        n: 3,  title: "Tag Eur It",
        location: "Europe",
        start: "Jul 26, 2022", end: "Jul 28, 2022",
        color: "#5aade8",
        image: "images/s3.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC5B-l2FQNOPJVFpqF0QVxfG",
        orientation: ""
      },
      {
        n: 4,  title: "Battle 4 America",
        location: "United States",
        start: "Oct 25, 2022", end: "Oct 28, 2022",
        color: "#f4845f",
        image: "images/s4.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7ogXbMvwuBSfj3LHVRCqLc",
        orientation: ""
      },
      {
        n: 5,  title: "Race to the End of the World",
        location: "New Zealand",
        start: "Jan 22, 2023", end: "Jan 26, 2023",
        color: "#52c98a",
        image: "images/s5.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC4SeH7qNw05wgU03HlRGiiS",
        orientation: ""
      },
      {
        n: 6,  title: "Capture the Flag Across Japan",
        location: "Japan",
        start: "Apr 19, 2023", end: "Apr 22, 2023",
        color: "#e8605a",
        image: "images/s6.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC6OjHpxnkSL2RzbmC2moNt1",
        orientation: ""
      },
      {
        n: 7,  title: "Tag Eur It 2",
        location: "Europe",
        start: "July 8, 2023", end: "July 11, 2023",
        color: "#5aade8",
        image: "images/s7.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC6wkQRczVE4Fz-4kUOIc3d1",
        orientation: ""
      },
      {
        n: 8,  title: "Arctic Escape",
        location: "United States",
        start: "Oct 23, 2023", end: "Oct 27, 2023",
        color: "#7ec8d8",
        image: "images/s8.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC6zyXJyImHgVdrC4Vl8SNG9",
        orientation: ""
      },
      {
        n: 9,  title: "Hide + Seek",
        location: "Switzerland",
        start: "Dec 11, 2023", end: "Dec 14, 2023",
        color: "#e8c45a",
        image: "images/s9.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7gTO_IVdiBv8nVPLKbqNa4",
        orientation: "vertical"
      },
      {
        n: 10, title: "AU$TRALIA  ",
        location: "Australia",
        start: "May 15, 2024", end: "June 19, 2024",
        color: "#f4a94e",
        image: "images/s10.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC4dhXkpNzUVsGFZp72v0UqL",
        orientation: ""
      },
      {
        n: 11, title: "Tag Eur It 3",
        location: "Europe",
        start: "May 29, 2024", end: "May 31, 2024",
        color: "#5aade8",
        image: "images/s11.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC56V3DHxfFVTMDzera__IFi",
        orientation: ""
      },
      {
        n: 12, title: "Hide + Seek: Japan",
        location: "Japan",
        start: "Dec 4, 2024", end: "Jan 15, 2025",
        color: "#e8605a",
        image: "images/s12.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC79KvPUh76PhFZ8x7q18hOW",
        orientation: "vertical"
      },
      {
        n: 13, title: "Schengen Showdown",
        location: "Schengen Area (Europe)",
        start: "Mar 5, 2025", end: "Apr 9, 2025",
        color: "#72bfa0",
        image: "images/s13.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC64gYhvs3PyyM_fRKpjq1l0",
        orientation: "vertical"
      },
      {
        n: 13.5, title: "Hide + Seek: NYC",
        location: "New York City, United States",
        start: "Apr 23, 2025", end: "Apr 30, 2025",
        color: "#7ec8d8",
        image: "images/s13.5.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC5aiPqLOh4v2mGGxm2_gmu6",
        orientation: ""
      },
      {
        n: 14, title: "SnaKe",
        location: "South Korea",
        start: "June 11, 2025", end: "July 16, 2025",
        color: "#e8857a",
        image: "images/s14.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC4ZwbTbCqICVjsZbgn80SaK",
        orientation: "vertical"
      },
      {
        n: 15, title: "Tag Eur It: All Stars",
        location: "Europe",
        start: "Sep 17, 2025", end: "Oct 22, 2025",
        color: "#5aade8",
        image: "images/s15.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7X7UoXDLnT8pPbAH6a45jM",
        orientation: "vertical"
      },
      {
        n: 16, title: "Hide + Seek : UK",
        location: "United Kingdom",
        start: "Dec 17, 2025", end: "Jan 28, 2026",
        color: "#5aade8",
        image: "images/s16.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC5V7encRbWQdst2keI78jyL",
        orientation: "vertical"
      }, 
      {
        n: 17, title: "Taiwan: Rail Rush",
        location: "Taiwan",
        start: "Mar 18, 2026", end: "2026",
        color: "#d47dbf",
        image: "images/s17.webp",
        youtube: "https://www.youtube.com/playlist?list=PLB7ZcpBcwdC7lbptiTx9d-eQLZuYvHeBm",
        orientation: ""
      },
    ];


    const list = document.getElementById('list');
    seasons.forEach(s => {
      const card = document.createElement('a');
      card.className = 'card';
      card.href = `season${s.n}.html`;
      card.style.background = s.color;

      const dates = (s.start === s.end || s.end === '2026')
        ? s.start
        : `${s.start} – ${s.end}`;

      const orientationClass = s.orientation === "vertical" ? " vertical" : "";

      const imageContent = s.image
        ? `<a href="${s.youtube}" target="_blank" onclick="event.stopPropagation()">
            <img src="${s.image}" alt="Season ${s.n}" />
          </a>`
        : `<span class="placeholder">Image</span>`;

      card.innerHTML = `
        <div class="card-header">
          <div class="card-season">Season ${s.n}</div>
          <div class="card-title">${s.title}</div>
        </div>
        <div class="card-image${orientationClass}">${imageContent}</div>
        <div class="card-footer">
          <div class="card-location">${s.location}</div>
          <div class="card-dates">${dates}</div>
        </div>
      `;
      list.appendChild(card);
    });