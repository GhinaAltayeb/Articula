/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import Sidebar from '../../Sidebar/Sidebar';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { PureComponent } from 'react';
import {
    ComposedChart,
    Line,
    Area,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { RadialBarChart, RadialBar } from 'recharts';
import ArticleManagement from '../../Components/ArticleManagement/ArticleManagement';
import { useUser } from '../../../UseConext/UserContext';


const Dashboard = () => {
    // const [articles, setArticles] = useState([]);
    const { user } = useUser() || {};
    const { id, csrf_token = '', token = '' } = user || {};
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {
        articles,
        fetchArticles,
        setArticles,
        setFiltering,
    } = ArticleManagement()
    const data = [
        {
            name: 'Jan',
            users: 510,
            article: 350,
            amt: 1400,
        },
        {
            name: 'Mar',
            users: 500,
            article: 300,
            amt: 1506,
        },
        {
            name: 'Jun',
            users: 800,
            article: 500,
            amt: 989,
        },
        {
            name: 'Sep',
            users: 1200,
            article: 800,
            amt: 1228,
        },
        {
            name: 'Nov',
            users: 1520,
            article: 1108,
            amt: 1100,
        },
    ];
    const data2 = [
        {
            name: 'Business',
            uv: 31.47,
            pv: 2400,
            fill: '#8884d8',
        },
        {
            name: 'Finance & Accounting',
            uv: 26.69,
            pv: 4567,
            fill: '#83a6ed',
        },
        {
            name: 'IT & Software',
            uv: 15.69,
            pv: 1398,
            fill: '#8dd1e1',
        },
        {
            name: 'Personal Development',
            uv: 8.22,
            pv: 9800,
            fill: '#82ca9d',
        },
        {
            name: 'Office Productivity',
            uv: 8.63,
            pv: 3908,
            fill: '#a4de6c',
        },
        {
            name: 'Marketing',
            uv: 2.63,
            pv: 4800,
            fill: '#d0ed57',
        },
        {
            name: 'Photography & Video',
            uv: 6.67,
            pv: 4800,
            fill: '#ffc658',
        },
    ];
    const style = {
        top: '50%',
        right: 0,
        transform: 'translate(0, -50%)',
        lineHeight: '24px',
    };

    const fetchUsers = () => {
        setLoading(true)
        setError(null)

        fetch(`https://tamkeen-dev.com/api/users-list?items_per_page=5`, {
            headers: {
                Authorization: `Basic ${token}`,
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message)
                    })
                }
                return response.json()
            })
            .then(data => {
                // console.log(data)
                setUsers(data.rows)
            })
            .catch(err => {
                setError(err.message)
            })
            .finally(() => {
                setLoading(false)
                console.log("fetch ended")
            })
    }
    
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    useEffect(() => {
        fetchArticles(0, 5)
        fetchUsers()
        const fetchData = async () => {
            try {
                const mockArticles = [
                    { id: 1, title: 'React Hooks Guide', desc: "In today’s fast-paced digital world, laptops have become an essential tool for work, education, entertainment, and communication. Their portability, power, and versatility make them indispensable for professionals, students, and casual users alike. Over the years, laptops have evolved significantly, offering better performance, longer battery life, and sleeker designs. This article explores the importance of laptops, their key features, and how they continue to shape modern life.</p><h2><strong>The Rise of Laptops</strong></h2><p>Laptops, also known as notebook computers, were first introduced in the 1980s as a portable alternative to bulky desktop computers. Early models were heavy and expensive, but advancements in technology have made them lighter, more affordable, and more powerful. Today, laptops come in various forms, including ultrabooks, gaming laptops, 2-in-1 convertibles, and business notebooks, catering to different user needs.</p>", date: '2023-05-15', author: 'Jane Doe' },
                    { id: 2, title: 'CSS Grid Tutorial', desc: "<h2><strong>Key Features of Modern Laptops</strong></h2><ol><li><strong>Portability</strong> – One of the biggest advantages of laptops is their compact design, allowing users to work or study from anywhere. Whether in a coffee shop, library, or during travel, laptops provide convenience and flexibility.</li><li><strong>Performance</strong> – Modern laptops are equipped with powerful processors (such as Intel Core i7/i9 or AMD Ryzen), high-speed RAM (up to 32GB or more), and fast SSD storage, ensuring smooth multitasking and quick load times.</li><li><strong>Battery Life</strong> – With improved battery technology, many laptops now offer 8-12 hours of usage on a single charge, making them ideal for professionals and students who need all-day productivity.</li><li><strong>Display &amp; Graphics</strong> – High-resolution screens (Full HD, 4K) and dedicated graphics cards (NVIDIA GeForce, AMD Radeon) enhance the viewing experience for gaming, video editing, and streaming.</li><li><strong>Connectivity</strong> – Features like USB-C, Thunderbolt, Wi-Fi 6, and Bluetooth 5.0 ensure fast data transfer and seamless connectivity with other devices.</li></ol><h2><strong>Uses of Laptops in Daily Life</strong></h2><ul><li><strong>Work &amp; Business</strong> – Remote work has increased the demand for laptops, enabling professionals to attend virtual meetings, manage projects, and collaborate online.</li><li><strong>Education</strong> – Students rely on laptops for online classes, research, and completing assignments, making e-learning more accessible.</li><li><strong>Entertainment</strong> – From streaming movies and music to gaming, laptops serve as portable entertainment hubs.</li><li><strong>Creativity</strong> – Graphic designers, video editors, and programmers use high-performance laptops for content creation and software development.</li></ul><h2><strong>Future of Laptops</strong></h2><p>The future of laptops looks promising, with innovations like foldable screens, AI-enhanced performance, and even longer battery life. Companies are also focusing on eco-friendly designs, using recycled materials to reduce electronic waste. Additionally, the integration of 5G connectivity will make laptops even more efficient for cloud computing and real-time collaboration.</p><h2><strong>Conclusion</strong></h2><p>Laptops have revolutionized the way we work, learn, and entertain ourselves. Their continuous evolution ensures that they remain a vital part of our daily lives. Whether for business, education, or personal use, a good laptop can significantly enhance productivity and convenience. As technology advances, we can expect even more powerful, efficient, and innovative laptops in the years to come.</p><p>Would you like recommendations on the best laptops for different needs? Let us know in the comments!</p>", date: '2023-05-10', author: 'John Smith' },
                    { id: 3, title: 'Node.js Best Practices', desc: "<h2><strong>Key Features of Modern Laptops</strong></h2><ol><li><strong>Portability</strong> – One of the biggest advantages of laptops is their compact design, allowing users to work or study from anywhere. Whether in a coffee shop, library, or during travel, laptops provide convenience and flexibility.</li><li><strong>Performance</strong> – Modern laptops are equipped with powerful processors (such as Intel Core i7/i9 or AMD Ryzen), high-speed RAM (up to 32GB or more), and fast SSD storage, ensuring smooth multitasking and quick load times.</li><li><strong>Battery Life</strong> – With improved battery technology, many laptops now offer 8-12 hours of usage on a single charge, making them ideal for professionals and students who need all-day productivity.</li><li><strong>Display &amp; Graphics</strong> – High-resolution screens (Full HD, 4K) and dedicated graphics cards (NVIDIA GeForce, AMD Radeon) enhance the viewing experience for gaming, video editing, and streaming.</li><li><strong>Connectivity</strong> – Features like USB-C, Thunderbolt, Wi-Fi 6, and Bluetooth 5.0 ensure fast data transfer and seamless connectivity with other devices.</li></ol><h2><strong>Uses of Laptops in Daily Life</strong></h2><ul><li><strong>Work &amp; Business</strong> – Remote work has increased the demand for laptops, enabling professionals to attend virtual meetings, manage projects, and collaborate online.</li><li><strong>Education</strong> – Students rely on laptops for online classes, research, and completing assignments, making e-learning more accessible.</li><li><strong>Entertainment</strong> – From streaming movies and music to gaming, laptops serve as portable entertainment hubs.</li><li><strong>Creativity</strong> – Graphic designers, video editors, and programmers use high-performance laptops for content creation and software development.</li></ul><h2><strong>Future of Laptops</strong></h2><p>The future of laptops looks promising, with innovations like foldable screens, AI-enhanced performance, and even longer battery life. Companies are also focusing on eco-friendly designs, using recycled materials to reduce electronic waste. Additionally, the integration of 5G connectivity will make laptops even more efficient for cloud computing and real-time collaboration.</p><h2><strong>Conclusion</strong></h2><p>Laptops have revolutionized the way we work, learn, and entertain ourselves. Their continuous evolution ensures that they remain a vital part of our daily lives. Whether for business, education, or personal use, a good laptop can significantly enhance productivity and convenience. As technology advances, we can expect even more powerful, efficient, and innovative laptops in the years to come.</p><p>Would you like recommendations on the best laptops for different needs? Let us know in the comments!</p>", date: '2023-05-05', author: 'Alice Johnson' }
                ];

                const mockUsers = [
                    { id: 1, name: 'Emma Watson', joinDate: '2023-05-12', image: '/Articula/images/topwriter1.png' },
                    { id: 2, name: 'Chris Evans', joinDate: '2023-05-08', image: '/Articula/images/topwriter2.png' },
                    { id: 3, name: 'Tom Holland', joinDate: '2023-05-01', image: '/Articula/images/topwriter3.png' }
                ];

                setArticles(mockArticles);
                setUsers(mockUsers);
            } catch (err) {
                setError('Failed to load data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className={styles.loading}>Loading dashboard...</div>;
    if (error) return <div className={styles.error}>{error}</div>;

    const truncateText = (text, length = 60) => {
        if (!text) return '';
        const cleanText = text.replace(/<[^>]*>/g, '');
        return cleanText.length > length
            ? cleanText.substring(0, length) + '...'
            : cleanText;
    };
    return (
        <Sidebar>
            <div className={styles.dashboard_page}>
                <Container className=' d-flex flex-column row-gap-40'>
                    <Row>
                        <Col className='title text-center' md={12}>
                            <h3>Dashboard Overview</h3>
                        </Col>
                    </Row>
                    <Row className={`${styles.statsContainer} `}>
                        <StatCard
                            title="Total Articles"
                            value="30+"
                            icon="/Articula/images/news-report.png"
                            color="var(--primary-700)"
                        />
                        <StatCard
                            title="Total Users"
                            value="40+"
                            icon="/Articula/images/users.png"
                            color="#5c1d06"
                        />
                        <StatCard
                            title="Job Opportunities"
                            value="50+"
                            icon="/Articula/images/job.png"
                            color="var(--primary-700)"
                        />
                        <StatCard
                            title="Trusted Companies"
                            value="50+"
                            icon="/Articula/images/company.png"
                            color="#5c1d06"
                        />
                    </Row>


                    <Row className={`${styles.recentContainer} `}>
                        <Col lg={6} className={styles.chartWrapper}>
                            <div className={styles.chartContainer2}>
                                <ResponsiveContainer width="100%" height={400}>
                                    <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" barSize={10} data={data2}>
                                        <RadialBar

                                            minAngle={15}
                                            label={{ position: 'insideStart', fill: '#fff' }}
                                            background
                                            clockWise
                                            dataKey="uv"
                                        />
                                        <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={style} />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                            </div>
                        </Col>
                        <Col lg={6} className={styles.chartWrapper}>
                            <div className={styles.chartContainer}>
                                <ResponsiveContainer width="100%" height={400}>
                                    <ComposedChart
                                        width={500}
                                        height={400}
                                        data={data}
                                        margin={{
                                            top: 20,
                                            right: 80,
                                            bottom: 20,
                                            left: 20,
                                        }}
                                    >
                                        <CartesianGrid stroke="#f5f5f5" />
                                        <XAxis dataKey="name" label={{ value: 'Months', position: 'insideBottomRight', offset: 0 }} scale="band" />
                                        <YAxis label={{ value: 'Numbers', angle: -90, position: 'insideLeft' }} />
                                        <Tooltip />
                                        <Legend />
                                        <Area type="monotone" dataKey="users" fill="#f6e3d5" stroke="#4d3424" />
                                        <Bar dataKey="article" barSize={20} fill="var(--orange)" />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </Col>

                    </Row>
                    <Row className='row-gap-5'>
                        <RecentItems
                            title="Newest Articles"
                            items={articles.slice(0, 4)}
                            renderItem={(article) => (
                                <>
                                    <div className='d-flex'>
                                        <img className='col-3' src={`https://tamkeen-dev.com${article.field_image}`} alt="" />

                                        <div className='col-9 flex-column ps-4'>
                                            <strong>{article.title}</strong>
                                            <p>{truncateText(article.body)}</p>
                                            <div className='d-flex flex-column flex-lg-row justify-content-between'>
                                                <span>by: {article.author}</span>
                                                <span>published at: {article.created}</span>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        />
                        <RecentItems
                            title="Newest Users"
                            items={users ? users.slice(0,4) : []}
                            renderItem={(user) => (
                                <>
                                    <div className='d-flex  flex-row gap-4'>
                                        <div className={styles.UserImage}>

                                            <img className='h-100'
                                                src={
                                                    user.user_picture && typeof user.user_picture === 'string'
                                                        ? (
                                                            user.user_picture.match(/src="([^"]+)"/)
                                                                ? `https://tamkeen-dev.com${user.user_picture.match(/src="([^"]+)"/)[1]}`
                                                                : "/Articula/images/profile.png"
                                                        )
                                                        : "/Articula/images/profile.png"
                                                } alt="" />
                                        </div>
                                        <div className='d-flex flex-column'>
                                            <strong>{user.name}</strong>
                                            <span>Gender: {user.field_gender}</span>
                                            <span>Joined: {
                                                user?.created && typeof user.created === 'string'
                                                    ? user.created.match(/>([^<]+)</)?.[1]?.trim() ||
                                                    new Date(
                                                        user.created.match(/datetime="([^"]+)"/)?.[1] || Date.now()
                                                    ).toLocaleDateString()
                                                    : 'Unknown join date'}
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}
                        />
                    </Row>
                </Container>
            </div>
        </Sidebar >
    );
};

const StatCard = ({ title, value, icon, color }) => (
    <Col className={styles.statCard} style={{ borderTop: `4px solid ${color}` }}>
        <div className={styles.statIcon}><img src={icon} alt="" /></div>
        <div className='d-flex flex-column align-items-start'>
            <h2 >{value}</h2>
            <p className={styles.statValue}>{title}</p>
        </div>
    </Col>
);

// Reusable Recent Items Component
const RecentItems = ({ title, items, renderItem }) => (
    <Col lg={6} className={styles.recentSection}>
        <h2>{title}</h2>
        <ul className='p-0'>
            {items.map((item, index) => (
                <li key={index} className={styles.recentItem}>
                    {renderItem(item)}
                </li>
            ))}
        </ul>
    </Col>
);

export default Dashboard;