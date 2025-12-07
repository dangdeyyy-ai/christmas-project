let header = document.getElementById("header");
let footer = document.getElementById("footer");

header.innerHTML = `
                    <a
                        href="/pages/homePage/index.html"
                        class="logo flex-r g5 m-g1 a-center"
                    >
                        <img
                            src="/assets/png/christmas-tree.png"
                            class="christmasTree"
                        />
                        <div class="c-black w7 f30 t-f24 m-f16">
                            <span class="c-red">Santa</span
                            ><span class="c-green">Care</span>
                        </div>
                    </a>

                    <div class="menu">
                        <a
                            href="/pages/homePage/index.html"
                            class="c-black menuLink"
                            >Trang chủ</a
                        >
                        <a
                            href="/pages/aboutUs/index.html"
                            class="c-black menuLink"
                            >Giới thiệu</a
                        >
                        <a
                            href="/pages/people/index.html"
                            class="c-black menuLink"
                            >Người nhận</a
                        >
                    </div>
                    <button class="primary">Tặng quà</button>
`;
