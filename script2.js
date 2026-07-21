// Project data array
const projects = [
  {
    title: "Evangadi Forum",
    image: "./assets/img/coverimg.jpg", // Replace with your image path
    liveLink: "https://evaforum.eyobatech.com/",
    githubLink:
      "https://github.com/EyobaGit/ai-powered-Evangadi-forum-project.git",
  },
  {
    title: "ChatGPT-clone",
    image: "/assets/img/chatgptcover.jpg", // Replace with your image path
    liveLink: "https://gpt-clone-tlid.vercel.app/",
    githubLink:
      "https://github.com/EyobaGit/ai-powered-Evangadi-forum-project.git",
  },
  // {
  //   title: "Amazon Clone",
  //   image:
  //     "https://www.parsehub.com/blog/content/images/size/w2000/2019/08/scrape-amazon-data.jpg",
  //   liveLink: "https://amazon-client.netlify.app/",
  //   githubLink: "https://github.com/EyobaGit/Amazon_client.git",
  // },
  {
    title: "Netflix-clone",
    image:
      "https://ik.imagekit.io/tp/20230207-proximus_pickx_netflix.png?tr=w-800,h-456", // Replace with your image path
    liveLink: "https://projecttmdb.netlify.app/",
    githubLink: "https://github.com/EyobaGit/netflix-clone.git",
  },
  {
    title: "Apple-clone",
    image: "./assets/img/Screenshot 2026-07-17 113516.jpg", // Replace with your image path
    liveLink: "https://apple-clone-deployed.vercel.app/",
    githubLink: "https://github.com/EyobaGit/Apple-clone-deployed.git",
  },

  //   {
  //     title: "WeatherApp",
  //     image: "weatherapp-screenshot.jpg", // Replace with your image path
  //     liveLink: "https://weatherapp.example.com",
  //     githubLink: "https://github.com/eyob/weatherapp"
  //   }
];

// Function to create project cards
function createProjectCards() {
  const container = document.getElementById("projectContainer");
  const grid = document.createElement("div");
  grid.classList.add("project-grid");

  // projects.forEach((project) => {
  //   const card = document.createElement("div");
  //   card.classList.add("project-card");

  //   const link = document.createElement("a");
  //   link.href = project.liveLink; // Link to live demo
  //   link.target = "_blank"; // Open in new tab

  //   const image = document.createElement("img");
  //   image.src = project.image;
  //   image.alt = `${project.title} Screenshot`;

  //   const title = document.createElement("div");
  //   title.textContent = project.title;

  //   link.appendChild(image);
  //   card.appendChild(link);
  //   card.appendChild(title); // Optional: Add title below image
  //   grid.appendChild(card);

  //   // Optional: Add GitHub link below
  //   const githubLink = document.createElement("a");
  //   githubLink.href = project.githubLink;
  //   githubLink.textContent = "View Code";
  //   githubLink.target = "_blank";
  //   card.appendChild(githubLink);
  // });

  projects.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.setAttribute("data-aos", "zoom-in");
    card.setAttribute("data-aos-delay", `${100 + index * 80}`);

    card.innerHTML = `
      <div class="card-image">
          <img loading="lazy" src="${project.image}" alt="${project.title}">
          <div class="overlay">
              <h3>${project.title}</h3>
          </div>
      </div>

      <div class="card-content">
          <a href="${project.liveLink}" target="_blank" class="live-btn">
              Live Demo
          </a>

          <a href="${project.githubLink}" target="_blank" class="github-btn">
              GitHub
          </a>
      </div>
  `;

    grid.appendChild(card);
  });

  container.appendChild(grid);
}

// Call the function when the page loads
window.addEventListener("load", createProjectCards);
