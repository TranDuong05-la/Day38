import GoToTop from "../../components/GoToTop";

import styles from "./ScrollDemo.module.scss";

export default function ScrollDemo() {

    return (

        <div className={styles.wrapper}>

            <h1>

                Scroll Demo

            </h1>

            <p>

                Scroll xuống dưới để hiện
                nút Go To Top.

            </p>

            {

                Array.from({

                    length:15

                }).map((_, index) => (

                    <section

                        key={index}

                        className={styles.card}

                    >

                        <h2>

                            Section {index + 1}

                        </h2>

                        <p>

                            Lorem ipsum dolor sit amet,
                            consectetur adipisicing elit.
                            Exercitationem architecto
                            officiis, voluptatibus
                            laboriosam molestiae
                            consequuntur.

                        </p>

                        <p>

                            Lorem ipsum dolor sit amet,
                            consectetur adipisicing elit.
                            Facilis doloremque saepe
                            veritatis doloribus
                            accusantium dignissimos
                            explicabo.

                        </p>

                    </section>

                ))

            }

            <GoToTop />

        </div>

    );

}