"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, BookOpen, Globe, CheckCircle, ArrowRight, Award, FileText, Mail, User } from 'lucide-react'
import { useState } from "react"

export default function HomePage() {
  const [showWeChat, setShowWeChat] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/company-logo-symbol.jpeg" alt="学佑星途 Logo" className="h-12 w-auto" />
              <span className="text-2xl font-bold text-foreground">学佑星途</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                服务项目
              </a>
              <a href="#tutors" className="text-muted-foreground hover:text-foreground transition-colors">
                寻找导师
              </a>
              <a href="#appealMentors" className="text-muted-foreground hover:text-foreground transition-colors">
                申诉导师
              </a>
              <a href="#success" className="text-muted-foreground hover:text-foreground transition-colors">
                成功案例
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                联系我们
              </a>
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <User className="h-6 w-6 text-primary" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center items-center gap-4 mb-8">
              <img src="/company-logo-symbol.jpeg" alt="学佑星途 Logo" className="h-32 w-auto" />
              <h1 className="text-6xl md:text-7xl font-bold text-primary">学佑星途</h1>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              与<span className="text-primary">专业导师</span>一起提升学业成绩
            </h2>
            <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
              连接高素质的教师和导师，专门帮助国际学生实现学术卓越并提高成绩。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                寻找导师 <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                了解更多
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>100+ 专业导师</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>服务20+国家</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>4.9/5 学生评分</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-4">我们的服务</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">为国际学生提供全方位的学术支持和申诉服务</p>
          </div>

          {/* Teaching Services */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12 text-primary">教学服务</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <BookOpen className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>学科辅导</CardTitle>
                  <CardDescription>数学、科学、语言等学科的专业指导</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>一对一课程</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>定制学习计划</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>进度跟踪</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Award className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>成绩提升</CardTitle>
                  <CardDescription>经过验证的策略来提升您的学术表现</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>学习技巧</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>考试准备</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>作业帮助</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Appeal Services */}
          <div>
            <h3 className="text-3xl font-bold text-center mb-12 text-primary">申诉服务</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Mail className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>学术申诉</CardTitle>
                  <CardDescription>专业导师帮助您撰写申诉邮件给大学</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>留学申诉</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>挂科申诉</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>非常规撤课</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>学术不端申诉</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <FileText className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>其他申诉</CardTitle>
                  <CardDescription>全面的申诉支持服务</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>退学申诉</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>延期申诉</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>学位申诉</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tutors */}
      <section id="tutors" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-4">认识我们的专业导师</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">具有学生成功记录的高素质教育工作者</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Jerry导师",
                subject: "数学与物理",
                rating: 4.9,
                students: 150,
                experience: "8年经验",
                image: "/professional-asian-female-teacher.png",
                university: "哥伦比亚大学",
                degree: "数学学士",
              },
              {
                name: "Jerry导师",
                subject: "英语与文学",
                rating: 4.8,
                students: 200,
                experience: "12年经验",
                image: "/professional-male-english-teacher.png",
                university: "哥伦比亚大学",
                degree: "英语文学学士",
              },
              {
                name: "Jerry导师",
                subject: "化学与生物",
                rating: 5.0,
                students: 120,
                experience: "10年经验",
                image: "/professional-latina-female-scientist.png",
                university: "哥伦比亚大学",
                degree: "化学学士",
              },
            ].map((tutor, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <img
                    src={tutor.image || "/placeholder.svg"}
                    alt={tutor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl">{tutor.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{tutor.subject}</CardDescription>
                  <div className="text-xs text-muted-foreground mt-1">
                    <p>
                      {tutor.university} - {tutor.degree}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{tutor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{tutor.students}+ 学生</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="mb-4">
                    {tutor.experience}
                  </Badge>
                  <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setShowWeChat(true)}>
                    预约课程
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Appeal Mentors */}
      <section id="appealMentors" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-4">申诉专业导师</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">专门帮助学生处理各类学术申诉的资深导师</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Jerry导师",
                subject: "学术申诉专家",
                rating: 4.9,
                cases: 85,
                experience: "12年经验",
                image: "/professional-chinese-lawyer.png",
                specialty: "留学申诉、学术不端",
                university: "哥伦比亚大学",
                degree: "法学学士",
              },
              {
                name: "Jerry导师",
                subject: "教育政策顾问",
                rating: 5.0,
                cases: 120,
                experience: "15年经验",
                image: "/professional-chinese-female-consultant.png",
                specialty: "挂科申诉、延期申请",
                university: "哥伦比亚大学",
                degree: "教育学学士",
              },
              {
                name: "Jerry导师",
                subject: "高等教育专家",
                rating: 4.8,
                cases: 95,
                experience: "10年经验",
                image: "/professional-chinese-male-professor.png",
                specialty: "退学申诉、学位申诉",
                university: "哥伦比亚大学",
                degree: "管理学学士",
              },
            ].map((mentor, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <img
                    src={mentor.image || "/placeholder.svg"}
                    alt={mentor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl">{mentor.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{mentor.subject}</CardDescription>
                  <p className="text-sm text-muted-foreground mt-2">{mentor.specialty}</p>
                  <div className="text-xs text-muted-foreground mt-1">
                    <p>
                      {mentor.university} - {mentor.degree}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{mentor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      <span>{mentor.cases}+ 成功案例</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="mb-4">
                    {mentor.experience}
                  </Badge>
                  <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setShowWeChat(true)}>
                    咨询申诉
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="success" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-4">成功案例</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              来自国际学生的真实成果，包括学习提升和申诉成功案例
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Academic Success Stories */}
            <div>
              <h3 className="text-2xl font-bold text-center mb-8 text-primary">学习成绩提升</h3>
              <div className="grid gap-6">
                {[
                  {
                    name: "Bill",
                    university: "多伦多大学",
                    course: "微积分",
                    improvement: "C+ 到 A-",
                    subject: "微积分",
                    quote: "我的导师帮助我理解了困扰我几个月的复杂概念。我的成绩显著提高了！",
                  },
                  {
                    name: "Bill",
                    university: "悉尼大学",
                    course: "有机化学",
                    improvement: "B- 到 A+",
                    subject: "化学",
                    quote: "个性化的方法和灵活的时间安排起到了关键作用。我终于对学习有了信心。",
                  },
                ].map((story, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-lg">{story.name}</CardTitle>
                        <Badge variant="outline">{story.university}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">{story.course}:</span>
                        <span className="font-semibold text-primary">{story.improvement}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground italic">"{story.quote}"</p>
                      <div className="flex mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Appeal Success Cases */}
            <div>
              <h3 className="text-2xl font-bold text-center mb-8 text-primary">申诉成功案例</h3>
              <div className="grid gap-6">
                {[
                  {
                    name: "Bill",
                    university: "英属哥伦比亚大学",
                    course: "计算机科学",
                    caseType: "学术不端申诉",
                    result: "申诉成功",
                    quote: "导师帮我准备了详细的申诉材料，最终成功撤销了学术不端的指控。",
                    duration: "3周处理",
                  },
                  {
                    name: "Bill",
                    university: "墨尔本大学",
                    course: "商业管理",
                    caseType: "挂科申诉",
                    result: "重新评分",
                    quote: "通过专业的申诉邮件，我成功获得了重新评分的机会，最终通过了课程。",
                    duration: "2周处理",
                  },
                  {
                    name: "Bill",
                    university: "伦敦大学学院",
                    course: "工程学",
                    caseType: "退学申诉",
                    result: "恢复学籍",
                    quote: "在导师的帮助下，我成功申诉了不公正的退学决定，重新回到了校园。",
                    duration: "4周处理",
                  },
                ].map((appealCase, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-lg">{appealCase.name}</CardTitle>
                        <Badge variant="outline">{appealCase.university}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">{appealCase.caseType}:</span>
                        <span className="font-semibold text-green-600">{appealCase.result}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {appealCase.course} - {appealCase.duration}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground italic">"{appealCase.quote}"</p>
                      <div className="flex mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-balance mb-4">准备好改变您的学术之路了吗？</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">加入数千名通过我们专业导师获得学术成功的国际学生</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              onClick={() => setShowWeChat(true)}
            >
              预约咨询
            </Button>
          </div>
        </div>
      </section>

      {showWeChat && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowWeChat(false)}
        >
          <div className="bg-background p-8 rounded-lg shadow-lg max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-center mb-4">联系我们</h3>
            <p className="text-center text-lg mb-6">请加微信123</p>
            <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setShowWeChat(false)}>
              确定
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold">学佑星途</span>
              </div>
              <p className="text-muted-foreground text-sm">通过专业辅导和指导，帮助国际学生实现学术卓越。</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">服务项目</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    学科辅导
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    成绩提升
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    考试准备
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    作业帮助
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">支持</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    帮助中心
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    联系我们
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    学生资源
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    导师指南
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">公司</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    关于我们
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    招聘信息
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    隐私政策
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    服务条款
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 学佑星途. 版权所有. 助力全球学生成功.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}