import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Save, User, Globe, Mail } from "lucide-react"
import { getUserProfile } from "@/app/lib/actions-server"
import { saveProfileAction } from "./actions"

export default async function AdminSettingsPage() {
  const profile = await getUserProfile()
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-100">Settings</h1>
        <p className="text-zinc-400 mt-2">Manage your portfolio settings and preferences</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100 flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form action={saveProfileAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="display_name" className="text-zinc-300">
                  Full Name
                </Label>
                <Input id="display_name" name="display_name" defaultValue={profile?.display_name || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="title" className="text-zinc-300">
                  Professional Title
                </Label>
                <Input id="title" name="title" defaultValue={profile?.title || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio" className="text-zinc-300">
                  Bio
                </Label>
                <Textarea id="bio" name="bio" rows={4} defaultValue={profile?.bio || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                <Save className="h-4 w-4 mr-2" />
                Save Profile
              </Button>
            </form>
          </CardContent>
        </Card>
        {/* Contact Settings */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100 flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form action={saveProfileAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-300">
                  Email Address
                </Label>
                <Input id="email" name="email" type="email" defaultValue={profile?.email || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-zinc-300">
                  Phone Number
                </Label>
                <Input id="phone" name="phone" defaultValue={profile?.phone || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location" className="text-zinc-300">
                  Location
                </Label>
                <Input id="location" name="location" defaultValue={profile?.location || ""} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
              </div>
              <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                <Save className="h-4 w-4 mr-2" />
                Save Contact Info
              </Button>
            </form>
          </CardContent>
        </Card>
        {/* Site Settings */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100 flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Site Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site-title" className="text-zinc-300">
                Site Title
              </Label>
              <Input
                id="site-title"
                defaultValue="Бабешин Константин — Дизайнер"
                className="bg-zinc-800 border-zinc-700 text-zinc-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="site-description" className="text-zinc-300">
                Site Description
              </Label>
              <Textarea
                id="site-description"
                rows={3}
                defaultValue="Портфолио Бабешина Константина — дизайнера, специализирующегося на веб‑дизайне, брендинге и цифровых продуктах."
                className="bg-zinc-800 border-zinc-700 text-zinc-100"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-zinc-300">Maintenance Mode</Label>
                <p className="text-sm text-zinc-500">Temporarily disable public access</p>
              </div>
              <Switch />
            </div>
            <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-zinc-300">Email Notifications</Label>
                <p className="text-sm text-zinc-500">Receive email alerts for new messages</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-zinc-300">Project Updates</Label>
                <p className="text-sm text-zinc-500">Get notified about project interactions</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-zinc-300">Weekly Reports</Label>
                <p className="text-sm text-zinc-500">Receive weekly portfolio analytics</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
              <Save className="h-4 w-4 mr-2" />
              Save Preferences
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
