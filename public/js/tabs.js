// ここからコードを書いてください

//HTML要素の取得:
export function setupTabs() {
  const homeLink = document.querySelector("[data-tab=home]");
  const converterLink = document.querySelector('[data-tab="converter"]');
  const homeSection = document.getElementById("home");
  const converterSection = document.getElementById("converter");
  console.log("converter Link:", converterLink);

  //イベント処理: ホームリンクのクリック
  homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    converterSection.classList.add("hidden");
    homeSection.classList.remove("hidden");
  });

  //イベント処理: 単位変換タブのクリック
  converterLink.addEventListener("click", (e) => {
    e.preventDefault();
    homeSection.classList.add("hidden");
    converterSection.classList.remove("hidden");
  });
}
