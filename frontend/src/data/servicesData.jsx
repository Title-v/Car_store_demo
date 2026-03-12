import React from 'react';

export const servicesData = {
    oil: {
        heroTitleHighlight: 'เปลี่ยนถ่ายน้ำมันเครื่อง',
        heroSubtitle: 'บริการของเรา',
        heroImage: '/images/oil_change.png',
        introSubtitle: 'บริการมาตรฐาน',
        introTitle: 'ดูแลเครื่องยนต์ของคุณด้วย',
        introTitleSpan: 'น้ำมันเครื่องคุณภาพ',
        introImage: '/images/oil_change.png',
        description:
            'การเปลี่ยนถ่ายน้ำมันเครื่องตามระยะที่กำหนดเป็นหัวใจสำคัญของการดูแลรักษารถยนต์ ทางอู่อำนวยเซอร์วิส เลือกใช้น้ำมันเครื่องเกรดพรีเมียมที่เหมาะสมกับรถยนต์แต่ละรุ่น เพื่อการปกป้องสูงสุด',
        badge: { title: 'บริการด่วน', value: '1 ชม.' },
        features: [
            {
                icon: 'fa-check',
                title: 'น้ำมันเครื่องเกรดสังเคราะห์ 100%',
                desc: 'ช่วยลดการสึกหรอ และระบายความร้อนได้ดีเยี่ยม',
            },
            {
                icon: 'fa-filter',
                title: 'เปลี่ยนไส้กรองแท้',
                desc: 'เราเปลี่ยนไส้กรองน้ำมันเครื่องและแหวนรองน็อตถ่ายใหม่ทุกครั้ง',
            },
            {
                icon: 'fa-stopwatch',
                title: 'Service เร่งด่วน',
                desc: 'นัดหมายล่วงหน้า ให้บริการเสร็จภายใน 1 ชั่วโมง',
            },
        ],
        ctaText: 'จองคิวเปลี่ยนน้ำมันเครื่อง',
    },
    suspension: {
        heroTitleHighlight: 'ซ่อมบำรุงช่วงล่าง',
        heroSubtitle: 'บริการของเรา',
        heroImage: '/images/petchkasem_repair/citroen_ds3/suspension.png',
        introSubtitle: 'ความปลอดภัยของคุณคือสิ่งสำคัญ',
        introTitle: 'Expert',
        introTitleSpan: 'Suspension Repair',
        introImage: '/images/petchkasem_repair/citroen_ds3/suspension.png',
        description:
            'ขับรถแล้วไม่มั่นใจ? รู้สึกว่ารถกระด้าง หรือมีเสียงรบกวนใจ? ปัญหาเหล่านี้สะท้อนว่าระบบช่วงล่างของคุณกำลังต้องการการดูแล ที่นี่เราเชี่ยวชาญการแก้ปัญหาช่วงล่างทุกรูปแบบ เราพร้อมดูแลตั้งแต่อาการเริ่มต้น เช่น ลูกหมากหลวม โช๊คอัพเสื่อมสภาพ จนถึงอาการหนักอย่าง พวงมาลัยสั่น และ รถร่อน ส่ายไปมาเวลาเข้าโค้ง เพื่อให้คุณขับขี่ได้อย่างสุนทรีย์ มั่นใจในทุกเส้นทาง อย่าปล่อยให้เสียงกุกกักกวนใจคุณ แวะมาปรึกษาเราวันนี้',
        badge: null,
        features: [
            {
                icon: 'fa-car-burst',
                title: 'โช๊คอัพและสปริง',
                desc: 'รับเปลี่ยนและซ่อมโช๊คอัพ เพื่อการยึดเกาะถนนที่ดีขึ้น',
            },
            {
                icon: 'fa-gears',
                title: 'ระบบเบรก',
                desc: 'เปลี่ยนผ้าเบรก เจียรจานเบรก และตรวจสอบระบบน้ำมันเบรกด้วยเครื่องมือ',
            },
            {
                icon: 'fa-toolbox',
                title: 'ลูกหมากและบูชยาง',
                desc: 'ตรวจสอบและเปลี่ยนอะไหล่ช่วงล่างที่เสื่อมสภาพ พร้อมเสนอราคาก่อนซ่อม',
            },
        ],
        ctaText: 'ปรึกษาปัญหาช่วงล่าง',
    },
    engine: {
        heroTitleHighlight: 'ตรวจเช็คเครื่องยนต์',
        heroSubtitle: 'บริการของเรา',
        heroImage: '/images/computer_check.png',
        introSubtitle: 'เทคโนโลยีทันสมัย',
        introTitle: 'วิเคราะห์ปัญหา DTC',
        introTitleSpan: 'ด้วยระบบคอมพิวเตอร์',
        introImage: '/images/computer_check.png',
        description:
            'ไฟรูปเครื่องโชว์? รถมีอาการสะดุด? เราใช้เครื่องมือวิเคราะห์ (Diagnostic Tools) ที่ทันสมัย รู้สาเหตุจริง ไม่ต้องเดา เพื่ออ่านค่าความผิดปกติของกล่อง ECU ทำให้ทราบสาเหตุที่แท้จริงและซ่อมแซมได้อย่างตรงจุด',
        badge: { title: 'มาตรฐาน', value: 'สากล' },
        features: [
            {
                icon: 'fa-laptop-code',
                title: 'สแกนโค้ด (DTC Code)',
                desc: 'อ่านรหัสข้อผิดพลาดเพื่อวินิจฉัยปัญหาระบบไฟและเครื่องยนต์',
            },
            {
                icon: 'fa-wave-square',
                title: 'ปรับจูนระบบ',
                desc: 'ตรวจสอบการทำงานของเซ็นเซอร์ต่างๆ ให้ทำงานสมบูรณ์',
            },
            {
                icon: 'fa-battery-full',
                title: 'ระบบไฟฟ้าและแบตเตอรี่',
                desc: 'ตรวจเช็คไดชาร์จ ไดสตาร์ท และระบบไฟส่องสว่าง',
            },
        ],
        ctaText: 'นัดตรวจเซ็ครถยนต์',
        extraContent: (
            <section
                className="diagnostic-info-section"
                style={{ padding: '80px 0', backgroundColor: '#f9f9f9' }}
            >
                <div className="container">
                    <h2 className="section-title text-center">
                        รู้ลึก รู้จริง <span>เรื่องวิเคราะห์เครื่องยนต์</span>
                    </h2>
                    <div
                        className="services-grid"
                        style={{
                            gridTemplateColumns: '1fr',
                            gap: '30px',
                            maxWidth: '900px',
                            margin: '0 auto',
                        }}
                    >
                        <div
                            className="service-card"
                            style={{
                                padding: '30px',
                                display: 'flex',
                                gap: '20px',
                                flexDirection: 'column',
                                cursor: 'default',
                                height: 'auto',
                            }}
                        >
                            <div>
                                <h3
                                    style={{
                                        color: 'var(--primary-color)',
                                        marginBottom: '15px',
                                    }}
                                >
                                    ทำไมต้องวิเคราะห์ด้วยคอมพิวเตอร์ ก่อนลงมือซ่อม?
                                </h3>
                                <p style={{ color: 'var(--text-light)' }}>
                                    รถยนต์รุ่นใหม่ โดยเฉพาะรถยุโรปอย่าง BMW, Mini Cooper หรือ
                                    Mercedes-Benz มีระบบไฟฟ้าและเซ็นเซอร์ที่ซับซ้อนมาก
                                    การสังเกตแค่อาการภายนอกอาจทำให้วินิจฉัยผิดพลาดได้
                                </p>
                                <p style={{ color: 'var(--text-light)', marginTop: '10px' }}>
                                    การใช้คอมพิวเตอร์อ่านค่า{' '}
                                    <strong>DTC (Diagnostic Trouble Code)</strong>{' '}
                                    จะช่วยชี้เป้าจุดเสียได้แม่นยำ 100% ซึ่งช่วยให้ลูกค้า{' '}
                                    <strong>"ประหยัดเงิน"</strong>{' '}
                                    เพราะไม่ต้องเสียค่าใช้จ่ายในการเปลี่ยนอะไหล่แบบเดาสุ่ม
                                    (Over-repair) และจบปัญหาได้รวดเร็วยิ่งขึ้น
                                </p>
                            </div>
                        </div>
                        <div
                            className="service-card"
                            style={{
                                padding: '30px',
                                borderLeft: '5px solid var(--primary-color)',
                                cursor: 'default',
                                height: 'auto',
                            }}
                        >
                            <h3 style={{ color: '#333', marginBottom: '15px' }}>
                                ตัวอย่างเคสจริง (Case Study)
                            </h3>
                            <p
                                style={{
                                    fontStyle: 'italic',
                                    color: '#555',
                                    marginBottom: '15px',
                                }}
                            >
                                "ลูกค้าเข้ามาด้วยอาการเครื่องยนต์สั่น
                                มีไฟรูปเครื่องโชว์หน้าปัด..."
                            </p>
                            <div
                                style={{
                                    backgroundColor: '#fff5f5',
                                    padding: '20px',
                                    borderRadius: '6px',
                                }}
                            >
                                <p style={{ marginBottom: '8px' }}>
                                    <strong style={{ color: 'var(--primary-color)' }}>
                                        การตรวจเช็ค:
                                    </strong>{' '}
                                    ใช้คอมพิวเตอร์สแกนพบฟ้อง Code เกี่ยวกับระบบจุดระเบิด (Misfire)
                                </p>
                                <p style={{ marginBottom: '8px' }}>
                                    <strong style={{ color: 'var(--primary-color)' }}>
                                        สาเหตุที่พบ:
                                    </strong>{' '}
                                    กราฟแสดงการทำงานของคอยล์จุดระเบิดสูบที่ 3 ผิดปกติ
                                    (จ่ายไฟไม่นิ่ง)
                                </p>
                                <p>
                                    <strong>การแก้ไข:</strong> เปลี่ยนคอยล์จุดระเบิดตรงรุ่น 1 ตัว
                                    อาการหายสนิท{' '}
                                    <strong style={{ color: '#28a745' }}>
                                        จบงานภายใน 1 ชั่วโมง
                                    </strong>{' '}
                                    ลูกค้าแฮปปี้ ไม่ต้องทิ้งรถนาน
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        ),
    },
};
