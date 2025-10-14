/**
 * メッセージオブジェクトを作成する。
 * @param {string} from ユーザーID
 * @param {string} action アクション文字列(request, response, success, delete)
 * @param {number} itemId アイテムID
 * @param {number} num アイテム数
 * @param {number} price 単価
 * @param {number} feeling 感情ID
 * @param {number} messageId 関連メッセージID
 * @returns
 */
function createCommunicateMessage(
  from,
  action,
  itemId,
  num,
  price,
  feeling,
  messageId
) {
  return {
    id: Date.now(),
    from,
    action,
    itemId,
    num,
    price,
    feeling,
    messageId,
    timestamp: new Date(),
  };
}

function createRequest(from, itemId, num, feeling) {
  const message = createCommunicateMessage(
    from,
    "request",
    itemId,
    num,
    0,
    feeling,
    undefined
  );
  return message;
}
