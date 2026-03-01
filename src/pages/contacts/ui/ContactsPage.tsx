import cls from './ContactsPage.module.scss';

export function ContactsPage() {
    return (
        <div className={cls.page}>
            <div className={cls.container}>
                <h1 className={cls.title}>Contacts</h1>

                <div className={cls.card}>
                    <div className={cls.info}>
                        <div className={cls.field}>
                            <span className={cls.label}>Name:</span>
                            <span className={cls.value}>Dias Nur</span>
                        </div>
                        <div className={cls.field}>
                            <span className={cls.label}>Email:</span>
                            <a href="mailto:diasdiasnur@gmail.com" className={cls.email}>
                                diasdiasnur@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                <p className={cls.footer}>
                    Feel free to reach out for any questions or feedback!
                </p>
            </div>
        </div>
    );
}

