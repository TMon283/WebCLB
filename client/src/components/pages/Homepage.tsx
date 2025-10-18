import React, { useState } from 'react';
import { Menu, X, Github, Users, Folder, Mail, ChevronRight, Code, Target, Lightbulb, Rocket } from 'lucide-react';

export default function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      name: 'E-Commerce Platform',
      description: 'Xây dựng nền tảng thương mại điện tử hoàn chỉnh với giỏ hàng, thanh toán online',
      tech: ['React', 'Node.js', 'MongoDB'],
      members: 5,
      status: 'active',
      progress: 65
    },
    {
      id: 2,
      name: 'Task Management App',
      description: 'Ứng dụng quản lý công việc theo nhóm với realtime collaboration',
      tech: ['Vue.js', 'Firebase', 'Tailwind'],
      members: 4,
      status: 'active',
      progress: 40
    },
    {
      id: 3,
      name: 'Trello',
      description: 'Hệ thống quản lý sự kiện cá nhân',
      tech: ['React'],
      members: 3,
      status: 'recruiting',
      progress: 20
    },
    {
      id: 4,
      name: 'Social Media Dashboard',
      description: 'Dashboard phân tích và quản lý nhiều tài khoản mạng xã hội',
      tech: ['React', 'Express', 'PostgreSQL'],
      members: 6,
      status: 'completed',
      progress: 100
    }
  ];

  const teams = [
    { name: 'Team A', members: 5, projects: 2, tech: 'Full-stack' },
    { name: 'Team B', members: 4, projects: 1, tech: 'Frontend' },
    { name: 'Team C', members: 6, projects: 2, tech: 'Backend & AI' },
    { name: 'Team D', members: 3, projects: 1, tech: 'Mobile' }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.status === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              {/* Thay YOUR_LOGO_URL bằng đường dẫn logo thực tế */}
              <img 
                src="YOUR_LOGO_URL" 
                alt="Codeking Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-bold text-gray-900">CODEKING</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-pink-600 transition font-medium">Trang chủ</a>
              <a href="#about" className="text-gray-700 hover:text-pink-600 transition font-medium">Về chúng tôi</a>
              <a href="#projects" className="text-gray-700 hover:text-pink-600 transition font-medium">Dự án</a>
              <a href="#teams" className="text-gray-700 hover:text-pink-600 transition font-medium">Nhóm</a>
              <a href="#join" className="text-gray-700 hover:text-pink-600 transition font-medium">Tham gia</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-600 transition font-medium">Liên hệ</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#home" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Trang chủ</a>
              <a href="#about" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Về chúng tôi</a>
              <a href="#projects" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Dự án</a>
              <a href="#teams" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Nhóm</a>
              <a href="#join" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Tham gia</a>
              <a href="#contact" className="block py-2 text-gray-700 hover:text-pink-600 font-medium">Liên hệ</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            CODEKING
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-300">
            Tư tin - Sáng tạo - Hợp tác - Thực tiễn
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Câu lạc bộ lập trình với phương pháp học qua dự án thực tế. 
            Cùng nhau xây dựng sản phẩm, phát triển kỹ năng và tạo ra giá trị.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button className="bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition">
              Tham gia ngay
            </button>
            <button className="border-2 border-pink-500 px-8 py-3 rounded-full font-semibold hover:bg-pink-500/10 transition">
              Xem dự án
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-pink-400 mb-2">20+</div>
              <div className="text-gray-400">Dự án</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-pink-400 mb-2">50+</div>
              <div className="text-gray-400">Thành viên</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-pink-400 mb-2">15+</div>
              <div className="text-gray-400">Công nghệ</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-pink-400 mb-2">4</div>
              <div className="text-gray-400">Teams</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Về Codeking</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 p-8 rounded-2xl border border-pink-500/20">
              <Target className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Sứ mệnh</h3>
              <p className="text-gray-300">
                Tạo môi trường học tập thực tế, giúp sinh viên phát triển kỹ năng lập trình 
                thông qua các dự án có giá trị thực tiễn.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-8 rounded-2xl border border-purple-500/20">
              <Lightbulb className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Phương pháp</h3>
              <p className="text-gray-300">
                Học qua làm (Learning by Doing) - Làm việc nhóm nhỏ, phân công vai trò rõ ràng, 
                áp dụng quy trình phát triển chuyên nghiệp.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500/10 to-pink-500/10 p-8 rounded-2xl border border-blue-500/20">
              <Rocket className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Tầm nhìn</h3>
              <p className="text-gray-300">
                Trở thành cộng đồng lập trình viên trẻ năng động, sáng tạo và 
                có khả năng làm việc trong môi trường thực tế.
              </p>
            </div>
          </div>

          {/* Bộ máy CLB */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center mb-4">Bộ máy Câu lạc bộ</h3>
            <p className="text-center text-gray-400 mb-12">
              Đội ngũ điều hành và hỗ trợ các hoạt động của Codeking
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Ban Chủ nhiệm */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                  <Users className="w-12 h-12" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-pink-400">Ban Chủ nhiệm</h4>
                <p className="text-gray-400 text-sm mb-3">Lãnh đạo và định hướng CLB</p>
                <div className="text-sm text-gray-300 space-y-1">
                  <p className="font-semibold">Hoàng Thái Minh</p>
                  <p className="text-gray-400">Chủ nhiệm</p>
                  <p className="font-semibold">Trần Võ Hữu Tài</p>
                  <p className="text-gray-400">Phó chủ nhiệm</p>
                </div>
              </div>

              {/* Ban Chuyên môn */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                  <Code className="w-12 h-12" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-purple-400">Ban Chuyên Môn</h4>
                <p className="text-gray-400 text-sm mb-3">Hỗ trợ kỹ thuật và mentoring</p>
                <div className="text-sm text-gray-300 space-y-1">
                  <p className="font-semibold">Quách Văn Sơn Bách</p>
                  <p className="text-gray-400">Trưởng ban</p>
                </div>
              </div>

              {/* Ban Truyền thông */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                  <Mail className="w-12 h-12" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-blue-400">Ban Truyền thông - Sự kiện</h4>
                <p className="text-gray-400 text-sm mb-3">Marketing và PR cho CLB</p>
                <div className="text-sm text-gray-300 space-y-1">
                  <p className="font-semibold">Nguyễn Thị Thanh Hương</p>
                  <p className="text-gray-400">Trưởng ban</p>
                </div>
              </div>

              {/* Ban Hậu cần */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-pink-600 flex items-center justify-center">
                  <Target className="w-12 h-12" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-cyan-400">Ban Hậu cần</h4>
                <p className="text-gray-400 text-sm mb-3">Tổ chức sự kiện và hoạt động</p>
                <div className="text-sm text-gray-300 space-y-1">
                  <p className="font-semibold">Đặng Quốc Toàn</p>
                  <p className="text-gray-400">Trưởng ban</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Dự án của chúng tôi</h2>
          <p className="text-center text-gray-400 mb-12">
            Khám phá các dự án đang được phát triển bởi các team của Codeking
          </p>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-full transition ${
                activeTab === 'all' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Tất cả
            </button>
            <button 
              onClick={() => setActiveTab('active')}
              className={`px-6 py-2 rounded-full transition ${
                activeTab === 'active' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Đang thực hiện
            </button>
            <button 
              onClick={() => setActiveTab('recruiting')}
              className={`px-6 py-2 rounded-full transition ${
                activeTab === 'recruiting' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Đang tuyển
            </button>
            <button 
              onClick={() => setActiveTab('completed')}
              className={`px-6 py-2 rounded-full transition ${
                activeTab === 'completed' 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              Hoàn thành
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map(project => (
              <div 
                key={project.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-pink-500/50 transition group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold group-hover:text-pink-400 transition">
                    {project.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    project.status === 'active' ? 'bg-green-500/20 text-green-300' :
                    project.status === 'recruiting' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-blue-500/20 text-blue-300'
                  }`}>
                    {project.status === 'active' ? 'Đang làm' :
                     project.status === 'recruiting' ? 'Tuyển thành viên' :
                     'Hoàn thành'}
                  </span>
                </div>
                
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{project.members} thành viên</span>
                  </div>
                  <span className="text-gray-400">{project.progress}%</span>
                </div>
                
                <div className="w-full bg-white/10 rounded-full h-2 mb-4">
                  <div 
                    className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                
                <button className="w-full py-2 border border-pink-500 rounded-lg hover:bg-pink-500/10 transition flex items-center justify-center gap-2">
                  Xem chi tiết <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section id="teams" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Các nhóm hoạt động</h2>
          <p className="text-center text-gray-400 mb-12">
            Mỗi team tập trung vào các dự án và công nghệ khác nhau
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition"
              >
                <h3 className="text-xl font-semibold mb-4 text-pink-400">{team.name}</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex justify-between">
                    <span>Thành viên:</span>
                    <span className="font-semibold">{team.members}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dự án:</span>
                    <span className="font-semibold">{team.projects}</span>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <span className="text-sm text-gray-400">Chuyên môn:</span>
                    <div className="text-sm font-semibold text-purple-300 mt-1">{team.tech}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Tham gia Codeking</h2>
          <p className="text-xl text-gray-300 mb-8">
            Bạn muốn học hỏi, phát triển kỹ năng và làm việc trên các dự án thực tế? 
            Hãy gia nhập cộng đồng của chúng tôi!
          </p>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-8">
            <h3 className="text-2xl font-semibold mb-6">Quy trình tham gia</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
                <h4 className="font-semibold mb-2">Đăng ký</h4>
                <p className="text-gray-400 text-sm">Điền form đăng ký, giới thiệu về bản thân và kỹ năng</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
                <h4 className="font-semibold mb-2">Phỏng vấn</h4>
                <p className="text-gray-400 text-sm">Trò chuyện với ban điều hành về mục tiêu và định hướng</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
                <h4 className="font-semibold mb-2">Bắt đầu</h4>
                <p className="text-gray-400 text-sm">Tham gia team, chọn dự án và bắt đầu coding!</p>
              </div>
            </div>
          </div>

          <button className="bg-gradient-to-r from-pink-500 to-purple-600 px-12 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-pink-500/50 transition">
            Đăng ký ngay
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Liên hệ với chúng tôi</h2>
          <p className="text-gray-400 mb-12">
            Có câu hỏi? Hãy kết nối với Codeking qua các kênh sau
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a href="#" className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-pink-500/50 transition group">
              <Mail className="w-12 h-12 mx-auto mb-4 text-pink-400 group-hover:scale-110 transition" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-400 text-sm">contact@codeking.vn</p>
            </a>
            
            <a href="#" className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-pink-500/50 transition group">
              <Github className="w-12 h-12 mx-auto mb-4 text-pink-400 group-hover:scale-110 transition" />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-gray-400 text-sm">github.com/codeking</p>
            </a>
            
            <a href="#" className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-pink-500/50 transition group">
              <Users className="w-12 h-12 mx-auto mb-4 text-pink-400 group-hover:scale-110 transition" />
              <h3 className="font-semibold mb-2">Discord</h3>
              <p className="text-gray-400 text-sm">Tham gia cộng đồng</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Codeking Club. All rights reserved.</p>
          <p className="mt-2 text-sm">Tư tin - Sáng tạo - Hợp tác - Thực tiễn</p>
        </div>
      </footer>
    </div>
  );
}
