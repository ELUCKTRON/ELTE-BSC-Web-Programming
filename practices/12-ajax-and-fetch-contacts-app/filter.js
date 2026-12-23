const form = document.querySelector("form");
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const name = this.querySelector("[name='name']").value;
  const response = await fetch(`ajax-filter.php?name=${name}`);
  const contacts = await response.json();
  console.log(contacts);
  document.querySelector("tbody").innerHTML = 
    Object.values(contacts).map(c => `
      <tr>
        <td>
          <a href="detail.php?id=${c.id}">
            ${c.name}
          </a>
        </td>
        <td>${c.emails.join(",")}</td>
      </tr>
    `).join("");
});