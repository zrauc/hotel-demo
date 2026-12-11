(function () {
  "use strict";

  const data = window.client || {};
  const text = (value) => {
    if (typeof value === "string") return value.trim();
    return typeof value === "number" && Number.isFinite(value) ? String(value) : "";
  };
  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    const content = text(value);
    if (!element || !content) return false;
    element.textContent = content;
    return true;
  };
  const hideIfEmpty = (element, value) => {
    if (!element || !text(value)) {
      if (element) element.hidden = true;
      return true;
    }
    return false;
  };
  const localImage = (source) => {
    const value = text(source);
    return value && !/^(?:javascript:|data:text\/html)/i.test(value) ? value : "";
  };
  const cleanPhone = (value) => text(value).replace(/[^\d+]/g, "");
  const create = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  };

  document.title = text(data.property_name) || "Homestay Demo";
  document.querySelectorAll("[data-property-name]").forEach((element) => {
    element.textContent = text(data.property_name);
  });

  const logo = document.querySelector("[data-logo]");
  const logoSource = localImage(data.logo_file);
  if (logo && logoSource) {
    logo.src = logoSource;
    logo.alt = text(data.property_name) + " logo";
    logo.hidden = false;
    document.querySelector(".wordmark").classList.add("has-logo");
  } else if (logo) {
    logo.hidden = true;
  }

  const heroSource = localImage(data.hero_image);
  const heroImage = document.querySelector("[data-hero-image]");
  if (heroImage && heroSource) {
    heroImage.src = heroSource;
    heroImage.alt = text(data.property_name) + " surrounded by the local landscape";
  } else {
    document.querySelector(".hero").classList.add("hero-no-image");
  }

  const meta = [text(data.property_type), text(data.town)].filter(Boolean).join(" · ");
  setText("[data-property-meta]", meta);
  hideIfEmpty(document.querySelector("[data-property-meta]"), meta);
  setText("[data-tagline]", text(data.tagline) || text(data.property_name));
  setText("[data-about]", data.about_text);
  hideIfEmpty(document.querySelector(".about-section"), data.about_text);

  const whatsappNumber = cleanPhone(data.whatsapp_number);
  const whatsappHref = whatsappNumber ? "https://wa.me/" + whatsappNumber.replace(/\D/g, "") : "";
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    if (!whatsappHref) link.hidden = true;
    else link.href = whatsappHref;
  });
  if (!whatsappHref) document.querySelector(".hero-content").classList.add("no-whatsapp");

  const rooms = document.querySelector("[data-rooms]");
  let roomCount = 0;
  for (let index = 1; index <= 3; index += 1) {
    const name = text(data["room_" + index + "_name"]);
    const description = text(data["room_" + index + "_desc"]);
    const image = localImage(data["room_" + index + "_image"]);
    if (!name && !description && !image) continue;

    const card = create("article", "room-card");
    if (image) {
      const img = create("img", "room-image");
      img.src = image;
      img.alt = name ? name + " at " + (text(data.property_name) || "the property") : "A room at " + (text(data.property_name) || "the property");
      img.loading = "lazy";
      card.appendChild(img);
    }
    const details = create("div", "room-details");
    if (name) details.appendChild(create("h3", "", name));
    if (description) details.appendChild(create("p", "", description));
    const price = text(data["room_" + index + "_price"]);
    if (price) details.appendChild(create("span", "room-price", price));
    card.appendChild(details);
    rooms.appendChild(card);
    roomCount += 1;
  }
  if (!roomCount) document.querySelector(".rooms-section").hidden = true;

  const amenityList = document.querySelector("[data-amenities]");
  const amenities = Array.isArray(data.amenities) ? data.amenities.filter((item) => text(item)) : [];
  amenities.forEach((item) => amenityList.appendChild(create("li", "", text(item))));
  if (!amenities.length) amenityList.hidden = true;
  setText("[data-checkin]", data.checkin_time);
  setText("[data-checkout]", data.checkout_time);
  hideIfEmpty(document.querySelector("[data-checkin-row]"), data.checkin_time);
  hideIfEmpty(document.querySelector("[data-checkout-row]"), data.checkout_time);
  if (!amenities.length && !text(data.checkin_time) && !text(data.checkout_time)) {
    document.querySelector(".amenities-section").hidden = true;
  }

  const gallery = document.querySelector("[data-gallery]");
  const galleryCaptions = ["Garden", "The Garden Room", "A taste of the hills", "The Ridge Room", "The Family Cottage", "The Coonoor hills"];
  let photoCount = 0;
  for (let index = 1; index <= 6; index += 1) {
    const source = localImage(data["gallery_" + index]);
    if (!source) continue;
    const figure = create("figure", "gallery-item");
    const image = create("img", "");
    image.src = source;
    image.alt = galleryCaptions[index - 1] + " at " + (text(data.property_name) || "the property");
    image.loading = "lazy";
    figure.appendChild(image);
    gallery.appendChild(figure);
    photoCount += 1;
  }
  if (!photoCount) document.querySelector(".gallery-section").hidden = true;

  const nearbyList = document.querySelector("[data-nearby]");
  const places = Array.isArray(data.nearby_places) ? data.nearby_places : [];
  let placeCount = 0;
  places.forEach((place) => {
    if (!place || !text(place.name)) return;
    const item = create("li", "nearby-item");
    item.appendChild(create("span", "", text(place.name)));
    if (text(place.distance)) item.appendChild(create("span", "nearby-distance", text(place.distance)));
    nearbyList.appendChild(item);
    placeCount += 1;
  });
  if (!placeCount) document.querySelector(".nearby-section").hidden = true;

  const reviews = document.querySelector("[data-reviews]");
  let reviewCount = 0;
  for (let index = 1; index <= 2; index += 1) {
    const quote = text(data["review_" + index + "_text"]);
    const name = text(data["review_" + index + "_name"]);
    if (!quote) continue;
    const block = create("blockquote", "review-card");
    if (quote) block.appendChild(create("p", "", "“" + quote + "”"));
    if (name) block.appendChild(create("cite", "", name));
    reviews.appendChild(block);
    reviewCount += 1;
  }
  if (!reviewCount) document.querySelector(".reviews-section").hidden = true;

  const address = text(data.address);
  setText("[data-address]", address);
  hideIfEmpty(document.querySelector("[data-address]"), address);
  const email = text(data.email);
  const emailLink = document.querySelector("[data-email]");
  if (email && emailLink) {
    emailLink.href = "mailto:" + email;
    emailLink.textContent = email;
  } else if (emailLink) emailLink.hidden = true;

  const instagram = text(data.instagram_link);
  const instagramLink = document.querySelector("[data-instagram]");
  if (instagram && instagramLink) {
    instagramLink.href = instagram;
    instagramLink.textContent = "Instagram";
  } else if (instagramLink) instagramLink.hidden = true;

  const mapsLink = text(data.maps_link);
  document.querySelectorAll("[data-directions]").forEach((link) => {
    if (!mapsLink) link.hidden = true;
    else link.href = mapsLink;
  });
  if (!address && !email && !instagram && !mapsLink) document.querySelector(".find-section").hidden = true;

  const phone = cleanPhone(data.phone_number);
  const callLink = document.querySelector("[data-call]");
  if (phone && callLink) callLink.href = "tel:" + phone;
  else if (callLink) callLink.hidden = true;
  const mobileBar = document.querySelector(".mobile-bar");
  if (mobileBar && !phone && !whatsappHref && !mapsLink) mobileBar.hidden = true;

  const brandColor = /^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(text(data.brand_color)) ? text(data.brand_color) : "#2F4F3E";
  document.documentElement.style.setProperty("--brand-color", brandColor);
  const normalized = brandColor.length === 4
    ? brandColor.slice(1).split("").map((digit) => parseInt(digit + digit, 16))
    : [1, 3, 5].map((position) => parseInt(brandColor.slice(position, position + 2), 16));
  const luminance = normalized.map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  }).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
  const darkInkLuminance = 0.021;
  const darkContrast = (luminance + 0.05) / (darkInkLuminance + 0.05);
  const lightContrast = 1.05 / (luminance + 0.05);
  const bestButtonContrast = Math.max(darkContrast, lightContrast);
  document.documentElement.style.setProperty("--brand-ink", darkContrast >= lightContrast ? "#1F2A24" : "#FFFFFF");
  document.documentElement.style.setProperty("--brand-button", bestButtonContrast >= 4.5 ? brandColor : "#2F4F3E");
  const paperLuminance = [246, 241, 231].map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  }).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);
  const paperContrast = (Math.max(luminance, paperLuminance) + 0.05) / (Math.min(luminance, paperLuminance) + 0.05);
  document.documentElement.style.setProperty("--brand-text", paperContrast >= 4.5 ? brandColor : "#2F4F3E");
}());
