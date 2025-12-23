// ----- Mobile Menu -----
const menutoggle = document.getElementById('menu-toggle');
const mobilemenu = document.querySelector('.mobile-menu .MobileLinks');

menutoggle.addEventListener('click', function() 
{
  if (mobilemenu.style.display === 'block') 
    {
    mobilemenu.style.display = 'none';
  } else 
    {
    mobilemenu.style.display = 'block';
  }
});

//--- User Form ---

const form = document.getElementById("usermessage");

if(form)
  {
  form.addEventListener("submit", function(e)
  {
    e.preventDefault();

    const firstName = document.getElementById("fn");
    const lastName = document.getElementById("ln");
    const message = document.getElementById("ma");
  
    
    const savedData = 
    {
      Fname:firstName.value,
      Lname:lastName.value,
      Note:message.value
    };

    sessionStorage.setItem("savedData", JSON.stringify(savedData));

    console.log("Data is saved:", savedData);
    alert("Thank you! Your message has been received.");
  });
};

document.addEventListener("DOMContentLoaded", function() 
{
  const  storedData = sessionStorage.getItem("savedData");

  if (storedData) 
  {
    const data = JSON.parse(storedData);

    firstName.value = data.Fname || "";
    lastName.value = data.Lname || "";
    message.value = data.Note || "";

    console.log("Session restored", data);

  };
});

//-----news letter----

document.addEventListener("DOMContentLoaded", function ()
{
  const letter = document.getElementById("news-letter");
  const mail = document.getElementById("nl");
  const popup = document.getElementById("popup");
  const closePopup = document.getElementById("closepopup");

  if (letter) 
  {
    letter.addEventListener("submit", function (e) 
    {
      e.preventDefault();

      const savedEmail = 
      {
        emailaddress: mail.value
      };

      sessionStorage.setItem("savedEmail", JSON.stringify(savedEmail));

      popup.classList.remove("Hidden"); 
    });
  }
  if (closePopup)
    {
    closePopup.addEventListener("click", function () 
    {
      popup.classList.add("Hidden");
      console.log("closed",closePopup);
    });
  };
});

//==========Shopping cart==============

//-----add to cart----
document.addEventListener("DOMContentLoaded", function () 
{
  const addToCartBtns = document.querySelectorAll(".btn");
  const addToCartwindow = document.getElementById("incartpopup");
  const closeCartwindow = document.getElementById("close");
  const priceDisplay = document.getElementById("pricedisplay");
  const showList = document.getElementById("itemsadded");
  const processOrder = document.getElementById("process");
  const clearOrder = document.getElementById("clear");

  let total = 0.00;
  let itemlist = [];

  addToCartBtns.forEach(function (btn) 
  {
    btn.addEventListener("click", function () {
      const product = btn.closest(".StoreFront");
      const name = product.querySelector(".Name").textContent;
      const price = parseFloat(
        product.querySelector(".Price").textContent.replace("$", "")
      );

      itemlist.push({ name, price });
      total += price;

      priceDisplay.textContent = `Total: $${total.toFixed(2)}`;

     
      showList.innerHTML = "";
      itemlist.forEach(function (item) 
      {
        const row = document.createElement("div");
        row.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        showList.appendChild(row);
      });

      addToCartwindow.classList.remove("Hidecart");
    });
  });

  closeCartwindow?.addEventListener("click", function () 
  {
    addToCartwindow.classList.add("Hidecart");
  });

  clearOrder?.addEventListener("click", function () 
  {
    total = 0;
    itemlist = [];
    priceDisplay.textContent = "Total: $0.00";
    showList.innerHTML = "";
  });

  processOrder?.addEventListener("click", function () 
  {
    if (itemlist.length === 0) 
    {
      alert("Your cart is empty.");
      return;
    }
    alert("Thank you for your order.");
  });
});



//----veiw cart----
document.addEventListener("DOMContentLoaded", function () 
{
  const cartWindow = document.getElementById("cartpopup");
  const openCart = document.getElementById("viewcart");
  const exitBtn = document.getElementById("exitcart");
  const Btns = document.querySelectorAll(".btn");

  let itemAdded = false; 
 

  
  Btns.forEach(function (btn)
    {
    btn.addEventListener("click", function () 
    {
      itemAdded = true;
    });
  });

  
  openCart.addEventListener("click", function () {
    if (!itemAdded) 
    {
      alert("Cart is empty!");
      return;

    }
    cartWindow.classList.remove("Hidden");
    
  });

  
  if (exitBtn) 
  {
    exitBtn.addEventListener("click", function () 
    {
      cartWindow.classList.add("Hidden");
      itemAdded = false;
    });
  }
});

