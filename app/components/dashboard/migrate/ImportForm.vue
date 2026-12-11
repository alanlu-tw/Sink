<script setup lang="ts">
import type { ImportData } from '#shared/schemas/import'
import { AlertCircle, CheckCircle, Download, SkipForward, Upload, XCircle } from '@lucide/vue'
import { createExportFilename } from '#shared/utils/export-file'
import { saveAsJson } from '@/utils/file'

const { previewMode } = useRuntimeConfig().public
const fileInput = useTemplateRef<HTMLInputElement>('fileInput')
const {
  selectedFile,
  parsedData,
  parseError,
  validationErrors,
  isImporting,
  importProgress,
  importResult,
  handleFile,
  importLinks,
  downloadSuccessItems,
  downloadSkippedItems,
  downloadFailedItems,
  reset,
} = useLinkImport()

const importTemplateData = {
  version: '1.0',
  links: [
    {
      url: 'https://example.com',
      slug: 'example',
      comment: 'Example link',
      title: 'Example',
      description: 'An example short link.',
      tags: ['example'],
    },
  ],
} satisfies Pick<ImportData, 'version' | 'links'>

function downloadTemplate() {
  saveAsJson(importTemplateData, createExportFilename('sink-import-template', 'json'))
}

function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file)
    void handleFile(file)
}

function resetForm() {
  reset()
  if (fileInput.value)
    fileInput.value.value = ''
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle><h2>{{ $t('migrate.import.title') }}</h2></CardTitle>
      <CardDescription>{{ $t('migrate.import.description') }}</CardDescription>
    </CardHeader>
    <CardContent class="space-y-4">
      <div class="space-y-4 rounded-lg border bg-muted/30 p-4">
        <div
          class="
            flex flex-col gap-3
            sm:flex-row sm:items-center sm:justify-between
          "
        >
          <div>
            <p class="font-medium">
              {{ $t('migrate.import.template.title') }}
            </p>
            <p class="text-sm text-muted-foreground">
              {{ $t('migrate.import.template.description') }}
            </p>
          </div>
          <Button variant="outline" size="sm" @click="downloadTemplate">
            <Download class="mr-2 size-4" />
            {{ $t('migrate.import.template.button') }}
          </Button>
        </div>

        <details class="rounded-md border bg-background/70 p-3">
          <summary class="cursor-pointer text-sm font-medium">
            {{ $t('migrate.import.template.fields_title') }}
          </summary>
          <p class="mt-2 text-sm text-muted-foreground">
            {{ $t('migrate.import.template.fields_description') }}
          </p>
          <div
            class="
              mt-4 grid gap-4
              md:grid-cols-2
            "
          >
            <div class="space-y-3">
              <p
                class="
                  text-xs font-semibold tracking-wide text-muted-foreground
                  uppercase
                "
              >
                {{ $t('migrate.import.template.required_title') }}
              </p>
              <div>
                <p class="font-medium">
                  version
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.version') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].url
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.url') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].slug
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.slug') }}
                </p>
              </div>
            </div>
            <div class="space-y-3">
              <p
                class="
                  text-xs font-semibold tracking-wide text-muted-foreground
                  uppercase
                "
              >
                {{ $t('migrate.import.template.optional_title') }}
              </p>
              <div>
                <p class="font-medium">
                  links[].comment
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.comment') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].title
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.title_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].description
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.description_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].image
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.image_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].favicon
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.favicon_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].apple / links[].google
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.apple_field') }}
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.google_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].domain
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.domain_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].tags
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.tags_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].expiration
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.expiration_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].password
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.password_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].geo
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.geo_field') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].cloaking / redirectWithQuery / disableOg / proxy / unsafe
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.optional_fields') }}
                </p>
              </div>
              <div>
                <p class="font-medium">
                  links[].id / createdAt / updatedAt
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ $t('migrate.import.template.ids_field') }}
                </p>
              </div>
            </div>
          </div>
        </details>
      </div>

      <div v-if="!parsedData && !parseError && !importResult">
        <FieldLabel for="links-import-file" class="mb-2">
          {{ $t('migrate.import.dropzone') }}
        </FieldLabel>
        <Input
          id="links-import-file"
          ref="fileInput"
          name="links-import-file"
          type="file"
          accept=".json"
          class="cursor-pointer"
          :disabled="!!previewMode"
          @change="handleFileSelect"
        />
        <p v-if="previewMode" class="mt-2 text-sm text-muted-foreground">
          {{ $t('migrate.import.preview_mode_tip') }}
        </p>
      </div>

      <Alert v-if="parseError" variant="destructive">
        <AlertCircle aria-hidden="true" />
        <AlertTitle>{{ parseError }}</AlertTitle>
        <AlertDescription>
          <div v-if="validationErrors.length > 0" class="mt-2 space-y-1">
            <p
              v-for="(error, index) in validationErrors"
              :key="index"
              class="font-mono text-sm"
            >
              {{ error }}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            class="mt-3"
            :disabled="isImporting"
            @click="resetForm"
          >
            {{ $t('common.try_again') }}
          </Button>
        </AlertDescription>
      </Alert>

      <div v-if="parsedData && !importResult" class="space-y-4">
        <div class="rounded-lg border bg-muted/30 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="font-medium">
                {{ selectedFile?.name }}
              </p>
              <p class="text-sm text-muted-foreground tabular-nums">
                {{ $t('migrate.import.links_found', { count: parsedData.links.length }) }}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              :aria-label="$t('migrate.import.import_more')"
              :disabled="isImporting"
              @click="resetForm"
            >
              <XCircle aria-hidden="true" class="size-4" />
            </Button>
          </div>
        </div>

        <div v-if="isImporting" class="space-y-2" role="status" aria-live="polite">
          <div class="flex items-center justify-between text-sm">
            <span>{{ $t('migrate.import.importing') }}</span>
            <span class="tabular-nums">{{ importProgress }}%</span>
          </div>
          <Progress
            :model-value="importProgress"
            :aria-label="$t('migrate.import.importing')"
            :aria-valuetext="`${importProgress}%`"
          />
        </div>

        <Button
          v-else
          class="w-full"
          @click="importLinks"
        >
          <Upload aria-hidden="true" class="size-4" />
          {{ $t('migrate.import.button') }}
        </Button>
      </div>

      <div v-if="importResult" class="space-y-4">
        <Alert role="status">
          <AlertTitle>
            {{ $t('migrate.import.result.title') }}
          </AlertTitle>
          <AlertDescription>
            <div class="space-y-2">
              <div class="flex items-center gap-2 text-sm">
                <CheckCircle aria-hidden="true" class="size-4" />
                <span class="tabular-nums">{{ $t('migrate.import.result.success') }}: {{ importResult.success }}</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <SkipForward
                  aria-hidden="true" class="size-4 text-muted-foreground"
                />
                <span class="tabular-nums">{{ $t('migrate.import.result.skipped') }}: {{ importResult.skipped }}</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-destructive">
                <XCircle aria-hidden="true" class="size-4 text-destructive" />
                <span class="tabular-nums">{{ $t('migrate.import.result.failed') }}: {{ importResult.failed }}</span>
              </div>
            </div>
          </AlertDescription>
        </Alert>

        <div class="flex flex-wrap gap-2">
          <Button
            variant="outline"
            :disabled="isImporting"
            @click="resetForm"
          >
            {{ $t('migrate.import.import_more') }}
          </Button>
          <Button
            v-if="importResult.success > 0"
            variant="default"
            class="tabular-nums"
            @click="downloadSuccessItems"
          >
            <Download aria-hidden="true" class="size-4" />
            {{ $t('migrate.import.download_success', { count: importResult.success }) }}
          </Button>
          <Button
            v-if="importResult.skipped > 0"
            variant="secondary"
            class="tabular-nums"
            @click="downloadSkippedItems"
          >
            <Download aria-hidden="true" class="size-4" />
            {{ $t('migrate.import.download_skipped', { count: importResult.skipped }) }}
          </Button>
          <Button
            v-if="importResult.failed > 0"
            variant="outline"
            class="tabular-nums"
            @click="downloadFailedItems"
          >
            <Download aria-hidden="true" class="size-4" />
            {{ $t('migrate.import.download_failed', { count: importResult.failed }) }}
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
