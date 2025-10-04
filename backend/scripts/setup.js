import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import BlogPost from '../models/BlogPost.js'

dotenv.config()

const samplePosts = [
  {
    title: "The Future of Creative Agencies in 2025",
    slug: "the-future-of-creative-agencies-2025",
    excerpt: "How design, AI, and product thinking are reshaping creative work.",
    content: `
      <h2>As tools and client expectations change...</h2>
      <p>As tools and client expectations change, agencies must evolve from service shops into product-minded partners. In 2025, creative work will be judged by outcomes—measured engagement, conversion lift, and long-term user experience—rather than by awards or visuals alone.</p>
      
      <h3>Embrace product thinking</h3>
      <p>Designers will pair closely with product and analytics teams. The best creative outcomes will come from testing, iterating, and measuring—design decisions backed by data.</p>
      
      <h3>Motion as clarity</h3>
      <p>Micro-interactions and motion will be used to teach users, reduce friction, and highlight calls to action.</p>
      
      <h3>Responsible automation</h3>
      <p>AI will automate repetitive tasks—but human craft will decide brand voice and final polish.</p>
      
      <p><strong>Ready to future-proof your brand? <a href="/contact">Book a free consultation →</a></strong></p>
    `,
    author: "Fluxo Team",
    featuredImage: "/api/placeholder/600/400",
    featuredAlt: "Futuristic agency workspace",
    date: new Date('2025-10-01'),
    published: true
  },
  {
    title: "5 Design Trends Shaping Modern Web Experiences",
    slug: "5-design-trends-2025",
    excerpt: "Practical trends you can apply today—plus code-friendly examples.",
    content: `
      <h2>Design trends that actually matter</h2>
      <p>Every year brings new design trends, but which ones are worth your time? Here are five trends that are not only visually appealing but also improve user experience and conversion rates.</p>
      
      <h3>1. Micro-interactions that guide users</h3>
      <p>Small animations that provide feedback and guide user actions. Think hover states, loading animations, and form validation feedback.</p>
      
      <h3>2. Bold typography hierarchies</h3>
      <p>Large, readable fonts that create clear information hierarchies and improve accessibility.</p>
      
      <h3>3. Asymmetrical layouts with purpose</h3>
      <p>Breaking the grid in intentional ways to create visual interest while maintaining usability.</p>
      
      <h3>4. Sustainable design practices</h3>
      <p>Optimizing for performance and reducing digital carbon footprints through efficient code and design.</p>
      
      <h3>5. Inclusive color palettes</h3>
      <p>Color schemes that work for users with various visual abilities and preferences.</p>
      
      <p>Want to implement these trends in your project? <a href="/contact">Let's talk →</a></p>
    `,
    author: "Fluxo Team",
    featuredImage: "/api/placeholder/600/400",
    featuredAlt: "Design trends illustration",
    date: new Date('2025-09-15'),
    published: true
  },
  {
    title: "How Motion Design Elevates Storytelling",
    slug: "motion-design-storytelling",
    excerpt: "Motion used well clarifies function and increases engagement—here's how.",
    content: `
      <h2>Motion with purpose</h2>
      <p>Motion design isn't just about making things look cool—it's about creating better user experiences through purposeful animation and transitions.</p>
      
      <h3>Guiding attention</h3>
      <p>Strategic use of motion can guide users' eyes to important elements, creating a natural flow through your interface.</p>
      
      <h3>Providing feedback</h3>
      <p>Animations can confirm actions, show loading states, and provide immediate feedback to user interactions.</p>
      
      <h3>Creating emotional connections</h3>
      <p>Thoughtful motion can add personality to your brand and create memorable experiences that users enjoy.</p>
      
      <h3>Improving usability</h3>
      <p>Smooth transitions help users understand spatial relationships and maintain context as they navigate.</p>
      
      <p>Ready to add motion to your project? <a href="/contact">Get in touch →</a></p>
    `,
    author: "Fluxo Team",
    featuredImage: "/api/placeholder/600/400",
    featuredAlt: "Motion design example",
    date: new Date('2025-08-30'),
    published: true
  }
]

async function setupDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fluxo')
    console.log('✅ Connected to MongoDB')

    // Create admin user if none exists
    const userCount = await User.countDocuments()
    if (userCount === 0) {
      const adminUser = new User({
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        role: 'admin'
      })
      await adminUser.save()
      console.log('✅ Admin user created')
      console.log(`   Username: ${adminUser.username}`)
      console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`)
    } else {
      console.log('ℹ️  Admin user already exists')
    }

    // Create sample blog posts if none exist
    const postCount = await BlogPost.countDocuments()
    if (postCount === 0) {
      await BlogPost.insertMany(samplePosts)
      console.log('✅ Sample blog posts created')
    } else {
      console.log('ℹ️  Blog posts already exist')
    }

    console.log('\n🎉 Database setup complete!')
    console.log('\nNext steps:')
    console.log('1. Start the backend server: npm run dev')
    console.log('2. Start the frontend: cd ../frontend && npm run dev')
    console.log('3. Visit http://localhost:3000 to see your site')
    console.log('4. Visit http://localhost:3000/admin to access the admin panel')

  } catch (error) {
    console.error('❌ Setup failed:', error)
  } finally {
    await mongoose.disconnect()
  }
}

setupDatabase()