import { api, refreshAccessToken } from "../../utils/axios/ApiReq";
async function Generate(imageData, UserPrompt, setEditorValue) {
  const makeRequest = () => {
    const formData = new FormData();
    formData.append("image", imageData)
    formData.append("userPrompt", UserPrompt)
    return fetch(
      "http://localhost:3000/generate",
      {
        method: "POST",
        body: formData,
        credentials: "include"
      }
    )
  }
  let response = await makeRequest()

  if (response.status === 401) {
    const error = await response.clone().json();
    console.log("refreshing");


    if (error.code === "SESSIONEXPIRED") {
      const refreshed = await refreshAccessToken();
      if (!refreshed) throw new Error("Session expired");

      response = await makeRequest();
    }
  }
  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message)
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder()
  let generatedCode = "";
  while (true) {
    const { done, value } = await reader.read()
    if (done) { break; }
    const chunk = decoder.decode(value);
    generatedCode += chunk;
    setEditorValue(generatedCode)
  }
}

async function Edit(code, editPrompt) {
  const response = await api.post("http://localhost:3000/generate/edit", {
    editPrompt: editPrompt,
    code: code
  })
  return response.data
}

export { Generate, Edit }