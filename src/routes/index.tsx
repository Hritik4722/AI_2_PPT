import { Button } from '#/components/ui/button'
import { Label } from '#/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/ui/select'
import { Slider } from '#/components/ui/slider'
import { Textarea } from '#/components/ui/textarea'
import { createPreesentation } from '#/features/presentation/actions/presentation-mutation'
import { LAYOUT_OPTIONS, SLIDE_STYLES, TONE_OPTIONS } from '#/features/presentation/constant/presentation-options'
import { PRESENTATION_TEMPLATES } from '#/features/presentation/constant/presentation-templates'
import { presentationQueryKeys } from '#/features/presentation/hooks/query-keys'
import { getSession } from '#/lib/auth.functions'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { Wand2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

type HomeFormState = {
  content: string
  slideCount: number
  style: (typeof SLIDE_STYLES)[number]['value']
  tone: (typeof TONE_OPTIONS)[number]['value']
  layout: (typeof LAYOUT_OPTIONS)[number]['value']
}

export const Route = createFileRoute('/')({
  beforeLoad: async ({ location }) => {
    const session = await getSession()
    if (!session) {
      throw redirect({
        to: '/login',
        search: { redirect: location.href },
      })
    }

    return { user: session.user }
  },
  component: Home,
})

function Home() {

  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [form, setForm] = useState<HomeFormState>({
    content: '',
    slideCount: 8,
    style: 'minimal',
    tone: 'formal',
    layout: 'balanced',
  })

  const createMut = useMutation({
    mutationFn:()=>createPreesentation({
      data:{
        prompt: form.content.trim(),
        slideCount: form.slideCount,
        style : form.style,
        tone : form.tone,
        layout: form.layout,
      }
    }),
    onSuccess:(presentation)=>{
      toast.success("Presentation created");
      queryClient.invalidateQueries({queryKey:presentationQueryKeys.list()})
      navigate({
        to:"/presentations/$presentationId",
        params:{presentationId:presentation.id}
      })
    },
    onError:(error)=>{
      toast.error("could not create prresentation")
      console.log(error)
    }
  })

  const handleCreate = ()=>{
    if(!form.content.trim()){
      toast.error("Please enter something")
      return;
    }

    createMut.mutate();
  }

  return (
    <main className="min-h-screen px-4 pt-28 pb-16 sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            What do you want to create?
          </h1>
          <p className="py-2 text-lg text-muted-foreground">
            Enter the content to generate a PPT
          </p>
        </div>

        <div className="glass space-y-7 rounded-3xl p-5 sm:p-8">
          <div>
            <Textarea
              placeholder="Describe your topic in detail or outline your key topics"
              value={form.content}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  content: e.target.value,
                }))
              }
              className="h-52 min-h-52 max-h-52 resize-none overflow-y-auto rounded-2xl border-border/70 bg-background/45 text-base focus-visible:ring-primary/30"
            />
            <div className="flex justify-between px-1 pt-2 text-xs text-muted-foreground">
              <span>{form.content.length.toLocaleString()} characters</span>
              <span>Markdown supported</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium">
                Slides: {form.slideCount}
              </Label>
              <Slider
                value={[form.slideCount]}
                onValueChange={(value) =>
                  setForm((s) => ({
                    ...s,
                    slideCount:
                      typeof value === 'number' ? value : (value[0] ?? s.slideCount),
                  }))
                }
                min={3}
                max={20}
                step={1}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Style</Label>
              <Select
                value={form.style}
                onValueChange={(value) =>
                  setForm((s) => ({
                    ...s,
                    style: value as HomeFormState['style'],
                  }))
                }
              >
                <SelectTrigger className="w-full rounded-xl border-border/70 bg-background/45">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  {SLIDE_STYLES.map((style) => (
                    <SelectItem key={style.value} value={style.value}>
                      {style.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Tone</Label>
              <Select
                value={form.tone}
                onValueChange={(value) =>
                  setForm((s) => ({
                    ...s,
                    tone: value as HomeFormState['tone'],
                  }))
                }
              >
                <SelectTrigger className="w-full rounded-xl border-border/70 bg-background/45">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  {TONE_OPTIONS.map((tone) => (
                    <SelectItem key={tone.value} value={tone.value}>
                      {tone.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Layout</Label>
              <Select
                value={form.layout}
                onValueChange={(value) =>
                  setForm((s) => ({
                    ...s,
                    layout: value as HomeFormState['layout'],
                  }))
                }
              >
                <SelectTrigger className="w-full rounded-xl border-border/70 bg-background/45">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  {LAYOUT_OPTIONS.map((layout) => (
                    <SelectItem key={layout.value} value={layout.value}>
                      {layout.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className='fles justify-center pt-2'>
            <Button
              size={"lg"}
              onClick={handleCreate}
              disabled={createMut.isPending || !form.content.trim()}
              className='rounded-xl px-8 gap-2 font-semibold'
            >
              <Wand2 className='size-5' />
              Generate PPT

            </Button>
          </div>
        </div>
        <div className='mt-8'>
          <p className='text-center text-sm text-muted-foreground mb-3'>
            Try a example template
          </p>
          <div className='flex flex-col justify-center gap-2'> 
               {PRESENTATION_TEMPLATES.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => {
                  setForm({
                    content: template.content,
                    slideCount: template.slides,
                    style: template.style,
                    tone: template.tone,
                    layout: template.layout,
                  })
                }}
                className="px-4 py-2 text-sm rounded-full border border-border/50 bg-card/50 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all"
              >
                {template.label}
              </button>
            ))}  
          </div>

        </div>
      </div>
    </main>
  )
}
