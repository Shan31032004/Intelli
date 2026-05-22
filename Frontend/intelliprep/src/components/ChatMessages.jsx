// components/ChatMessages.jsx

export default function ChatMessages({ messages }) {

  return (
    <div className="w-full flex flex-col gap-6">

      {messages.map((message, index) => {

        const isUser = message.role === "user";

        return (

          <div
            key={index}
            className={`w-full flex ${
              isUser
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`
                max-w-[80%]
                px-5
                py-3
                rounded-3xl
                text-[15px]
                whitespace-pre-wrap
                break-words
                ${
                  isUser
                    ? "bg-white text-black"
                    : "bg-[#2f2f2f] text-white border border-[#3a3a3a]"
                }
              `}
            >
              {message.content}
            </div>

          </div>
        );
      })}
    </div>
  );
}