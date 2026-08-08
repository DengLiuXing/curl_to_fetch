import { ref, computed } from 'vue';
import { parseCurl } from '../parser/index.js';
import { generateFetch } from '../generator/generateFetch.js';
import { executeFetch } from '../executor/executeFetch.js';
import { toast } from '../utils/toast.js';

let instance = null;

export function useCurlConverter() {
  if (instance) return instance;
  instance = createCurlConverter();
  return instance;
}

function createCurlConverter() {
  const curlInput = ref('');
  const customHeaders = ref([]);
  const selectedFile = ref({ name: '', content: '', type: '' });
  const encoding = ref('utf-8');
  const lastFetchCode = ref('');

  const response = ref({
    loading: false,
    ok: null,
    status: 0,
    statusText: '',
    headers: '',
    body: ''
  });

  function getSelectedFileBody(body) {
    if (typeof body !== 'string' || !body.startsWith('@')) return null;
    const fileName = body.slice(1);
    if (!fileName || fileName !== selectedFile.value.name) return null;
    return selectedFile.value.content;
  }

  const baseParsed = computed(() => {
    const trimmed = curlInput.value.trim();
    if (!trimmed.startsWith('curl')) return null;
    return parseCurl(trimmed);
  });

  const parsed = computed(() => {
    if (!baseParsed.value) return null;
    const headers = { ...baseParsed.value.headers };
    customHeaders.value.filter(h => h.enabled).forEach(h => {
      headers[h.key] = h.value;
    });
    return { ...baseParsed.value, headers };
  });

  const fetchCode = computed(() => {
    if (!parsed.value) return '';
    const fileBody = getSelectedFileBody(parsed.value.body);
    return generateFetch(parsed.value, fileBody);
  });

  const canExecute = computed(() => !!fetchCode.value);

  function convert() {
    if (!fetchCode.value) {
      toast('无法解析该 curl 命令');
      return;
    }
    lastFetchCode.value = fetchCode.value;
    toast('转换成功');
  }

  async function copyCode() {
    const text = fetchCode.value;
    if (!text || text.startsWith('//')) {
      toast('没有可复制的代码');
      return;
    }
    await navigator.clipboard.writeText(text);
    toast('已复制到剪贴板');
  }

  async function execFetch() {
    if (!parsed.value) return;
    response.value.loading = true;
    response.value.body = '';
    response.value.headers = '';
    response.value.ok = null;

    try {
      const fileBody = getSelectedFileBody(parsed.value.body);
      const result = await executeFetch(parsed.value, fileBody, encoding.value);
      response.value = { ...result, loading: false };
      toast(result.ok ? '请求成功' : '请求失败');
    } catch (e) {
      response.value = {
        loading: false,
        ok: false,
        status: 0,
        statusText: '',
        headers: '',
        body: e.message
      };
      toast('请求失败');
    }
  }

  function addCustomHeader(key, value) {
    if (!key.trim()) {
      toast('请输入 Header 名称');
      return false;
    }
    customHeaders.value.push({ key: key.trim(), value: value.trim(), enabled: true });
    toast('Header 已添加');
    return true;
  }

  function removeCustomHeader(index) {
    customHeaders.value.splice(index, 1);
  }

  function toggleCustomHeader(index) {
    customHeaders.value[index].enabled = !customHeaders.value[index].enabled;
  }

  async function handleFileSelect(file) {
    if (!file) {
      selectedFile.value = { name: '', content: '', type: '' };
      return;
    }
    try {
      const content = await file.text();
      selectedFile.value = {
        name: file.name,
        content,
        type: file.type || 'application/octet-stream'
      };
      toast(`已选择文件：${file.name}`);
    } catch {
      selectedFile.value = { name: '', content: '', type: '' };
      toast('文件读取失败');
    }
  }

  function insertFilePath() {
    if (!selectedFile.value.name) {
      toast('请先选择本地文件');
      return null;
    }
    return `@${selectedFile.value.name}`;
  }

  function loadExample() {
    curlInput.value = `curl 'https://httpbin.org/get' \\
  -H 'Accept: application/json' \\
  -H 'User-Agent: curl-to-fetch/1.0' \\
  --compressed`;
  }

  function clearAll() {
    curlInput.value = '';
    customHeaders.value = [];
    selectedFile.value = { name: '', content: '', type: '' };
    lastFetchCode.value = '';
    response.value = {
      loading: false,
      ok: null,
      status: 0,
      statusText: '',
      headers: '',
      body: ''
    };
    toast('已清空');
  }

  return {
    curlInput,
    customHeaders,
    selectedFile,
    encoding,
    lastFetchCode,
    response,
    parsed,
    fetchCode,
    canExecute,
    convert,
    copyCode,
    execFetch,
    addCustomHeader,
    removeCustomHeader,
    toggleCustomHeader,
    handleFileSelect,
    insertFilePath,
    loadExample,
    clearAll
  };
}
